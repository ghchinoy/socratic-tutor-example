# Ontologies & Taxonomies — Starter Notes

*Starter study reference for the default `ontologies` topic. Replace or add your own files under `starters/<your-topic>/` to tutor any subject.*

## The Semantic Spectrum

| Structure | Primary Relations | Formal Reasoning | Example |
| --- | --- | --- | --- |
| **Taxonomy** | Strict hierarchy (`is-a`, `broader/narrower`) | Subsumption / classification | Linnaean biology, SKOS thesauri |
| **Ontology** | Typed classes, arbitrary relations, axioms, constraints | Deductive inference & consistency checking | OWL 2, BFO, Schema.org + axioms |
| **Knowledge Graph** | Instance triples/edges grounded against a schema | Querying (SPARQL / GQL) + optional validation | Wikidata, enterprise graphs |

## Core Distinctions

1. **Expressiveness vs. Mappability:** An ontology isn't simply "concepts that are hard to map." Both taxonomies and ontologies can be mapped; ontologies add richer *axioms* (disjointness, cardinality, transitivity, property chains) that let a reasoner infer new facts.
2. **Open-World vs. Closed-World Assumption:**
   - **OWL (Open-World):** A missing triple means *"unknown"*, not *"false."*
   - **SHACL / ShEx (Closed-World):** Validates graph shapes against explicit constraints — a missing required property triggers a violation.
3. **LLMs vs. Formal Verifiers:** Modern LLMs excel at *probabilistic grounding* (mapping messy natural language onto candidate classes/relations), while formal reasoners and validators (OWL reasoners, SHACL) guarantee *deterministic consistency*.

## Open Questions to Explore

- When is a lightweight SKOS taxonomy strictly better than a full OWL ontology?
- How do RDF triples differ from Labeled Property Graphs (LPG) when modeling provenance?
- How can an LLM propose ontology mappings that a SHACL validator deterministically checks?
