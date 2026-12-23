package main

import (
	"bytes"
	"compress/gzip"
	"crypto/sha256"
	"fmt"
	"io"
	"io/fs"
	"mime"
	"net/http"
	"path"
	"strconv"
	"strings"
	"sync"
)

var gzipWriterPool = sync.Pool{
	New: func() any {
		return gzip.NewWriter(io.Discard)
	},
}

type precompressedAsset struct {
	raw         []byte
	gzipped     []byte
	contentType string
	etag        string
}

func buildPrecompressedAssets(webFS fs.FS) (map[string]precompressedAsset, error) {
	assets := make(map[string]precompressedAsset)
	err := fs.WalkDir(webFS, ".", func(rel string, d fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if d.IsDir() || !isPrecompressibleAsset(rel) {
			return nil
		}
		raw, err := fs.ReadFile(webFS, rel)
		if err != nil {
			return err
		}
		var buf bytes.Buffer
		gw, err := gzip.NewWriterLevel(&buf, gzip.BestCompression)
		if err != nil {
			return err
		}
		if _, err := gw.Write(raw); err != nil {
			_ = gw.Close()
			return err
		}
		if err := gw.Close(); err != nil {
			return err
		}
		assets[rel] = precompressedAsset{
			raw:         raw,
			gzipped:     buf.Bytes(),
			contentType: contentTypeForAsset(rel, raw),
			etag:        weakETag(raw),
		}
		return nil
	})
	if err != nil {
		return nil, err
	}
	return assets, nil
}

func isPrecompressibleAsset(rel string) bool {
	switch strings.ToLower(path.Ext(rel)) {
	case ".html", ".js", ".css", ".svg":
		return true
	default:
		return false
	}
}

func contentTypeForAsset(rel string, raw []byte) string {
	switch strings.ToLower(path.Ext(rel)) {
	case ".html":
		return "text/html; charset=utf-8"
	case ".js":
		return "text/javascript; charset=utf-8"
	case ".css":
		return "text/css; charset=utf-8"
	case ".svg":
		return "image/svg+xml"
	}
	if ct := mime.TypeByExtension(path.Ext(rel)); ct != "" {
		return ct
	}
	return http.DetectContentType(raw)
}

func servePrecompressedAsset(w http.ResponseWriter, r *http.Request, asset precompressedAsset, checkETag bool) {
	addVaryHeader(w.Header(), "Accept-Encoding")
	if checkETag {
		w.Header().Set("ETag", asset.etag)
		if ifNoneMatchMatches(r.Header.Values("If-None-Match"), asset.etag) {
			w.WriteHeader(http.StatusNotModified)
			return
		}
	}

	w.Header().Set("Content-Type", asset.contentType)
	body := asset.raw
	if acceptsGzip(r) {
		w.Header().Set("Content-Encoding", "gzip")
		body = asset.gzipped
	}
	w.Header().Set("Content-Length", strconv.Itoa(len(body)))
	w.WriteHeader(http.StatusOK)
	if r.Method != http.MethodHead {
		_, _ = w.Write(body)
	}
}

func withGzip(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if isWebSocketUpgrade(r) {
			next(w, r)
			return
		}
		addVaryHeader(w.Header(), "Accept-Encoding")
		if r.Method == http.MethodHead || !acceptsGzip(r) {
			next(w, r)
			return
		}

		gzw := &gzipResponseWriter{ResponseWriter: w}
		defer gzw.Close()
		next(gzw, r)
	}
}

type gzipResponseWriter struct {
	http.ResponseWriter
	gw          *gzip.Writer
	wroteHeader bool
	compress    bool
}

func (g *gzipResponseWriter) WriteHeader(statusCode int) {
	if g.wroteHeader {
		return
	}
	g.wroteHeader = true

	if statusCode >= 200 &&
		statusCode != http.StatusNoContent &&
		statusCode != http.StatusNotModified &&
		g.Header().Get("Content-Encoding") == "" {
		g.compress = true
		g.Header().Del("Content-Length")
		g.Header().Set("Content-Encoding", "gzip")
		gw := gzipWriterPool.Get().(*gzip.Writer)
		gw.Reset(g.ResponseWriter)
		g.gw = gw
	}
	g.ResponseWriter.WriteHeader(statusCode)
}

func (g *gzipResponseWriter) Write(p []byte) (int, error) {
	if !g.wroteHeader {
		if g.Header().Get("Content-Type") == "" {
			g.Header().Set("Content-Type", http.DetectContentType(p))
		}
		g.WriteHeader(http.StatusOK)
	}
	if g.compress && g.gw != nil {
		return g.gw.Write(p)
	}
	return g.ResponseWriter.Write(p)
}

func (g *gzipResponseWriter) Flush() {
	if g.gw != nil {
		_ = g.gw.Flush()
	}
	if flusher, ok := g.ResponseWriter.(http.Flusher); ok {
		flusher.Flush()
	}
}

func (g *gzipResponseWriter) Unwrap() http.ResponseWriter {
	return g.ResponseWriter
}

func (g *gzipResponseWriter) Close() {
	if g.gw != nil {
		_ = g.gw.Close()
		g.gw.Reset(io.Discard)
		gzipWriterPool.Put(g.gw)
		g.gw = nil
	}
}

func acceptsGzip(r *http.Request) bool {
	for _, header := range r.Header.Values("Accept-Encoding") {
		for part := range strings.SplitSeq(header, ",") {
			part = strings.TrimSpace(part)
			if part == "" {
				continue
			}
			coding, params, hasParams := strings.Cut(part, ";")
			coding = strings.ToLower(strings.TrimSpace(coding))
			if coding != "gzip" {
				continue
			}
			if !hasParams {
				return true
			}
			q := 1.0
			for param := range strings.SplitSeq(params, ";") {
				k, v, ok := strings.Cut(strings.TrimSpace(param), "=")
				if !ok || !strings.EqualFold(strings.TrimSpace(k), "q") {
					continue
				}
				parsed, err := strconv.ParseFloat(strings.TrimSpace(v), 64)
				if err != nil {
					q = 0
				} else {
					q = parsed
				}
			}
			return q > 0
		}
	}
	return false
}

func isWebSocketUpgrade(r *http.Request) bool {
	if strings.EqualFold(strings.TrimSpace(r.Header.Get("Upgrade")), "websocket") {
		return true
	}
	for _, header := range r.Header.Values("Connection") {
		for token := range strings.SplitSeq(header, ",") {
			if strings.EqualFold(strings.TrimSpace(token), "upgrade") &&
				strings.EqualFold(strings.TrimSpace(r.Header.Get("Upgrade")), "websocket") {
				return true
			}
		}
	}
	return false
}

func addVaryHeader(h http.Header, token string) {
	for _, existing := range h.Values("Vary") {
		for part := range strings.SplitSeq(existing, ",") {
			if strings.EqualFold(strings.TrimSpace(part), token) {
				return
			}
		}
	}
	h.Add("Vary", token)
}

func weakETag(data []byte) string {
	sum := sha256.Sum256(data)
	return fmt.Sprintf(`W/"%x"`, sum)
}

func ifNoneMatchMatches(headers []string, etag string) bool {
	target, ok := normalizeWeakETag(etag)
	if !ok {
		return false
	}
	for _, header := range headers {
		for candidate := range strings.SplitSeq(header, ",") {
			candidate = strings.TrimSpace(candidate)
			if candidate == "*" {
				return true
			}
			if normalized, ok := normalizeWeakETag(candidate); ok && normalized == target {
				return true
			}
		}
	}
	return false
}

func normalizeWeakETag(tag string) (string, bool) {
	tag = strings.TrimSpace(tag)
	tag = strings.TrimPrefix(tag, "W/")
	if len(tag) < 2 || tag[0] != '"' || tag[len(tag)-1] != '"' {
		return "", false
	}
	return tag, true
}
