.PHONY: run dev build build-fe lint test vulncheck

run: build-fe
	./start-tutor.sh

dev:
	cd web && npm run dev

build-fe:
	cd web && npm run build

build: build-fe
	cd tutor && go build -o /dev/null .

lint:
	@test -z "$$(gofmt -s -l tutor)" || (echo "Run gofmt -s -w tutor:" && gofmt -s -l tutor && exit 1)
	cd tutor && go vet ./...
	cd web && npm run typecheck

test:
	cd tutor && go test -race -v ./...

vulncheck:
	cd tutor && govulncheck ./...
