<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-fontbook — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-fontbook-v1`
- **Display Name**: Font Book Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appFontbookToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appFontbookToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FontFamily` (PK: `entityId`) — A top-level font family grouping multiple faces by shared design lineage.
- `FontFace` (PK: `entityId`) — A specific face within a family defined by family plus normalised style; deduplicated across duplicate installations.
- `WeightRecord` (PK: `entityId`) — Numeric weight value for a font face; nil weight is represented as absent rather than guessed.
- `CatalogEntry` (PK: `entityId`) — A registry entry linking a font family to the ISIC classification and catalog metadata.
- `ProvenanceArtifact` (PK: `entityId`) — Provenance record binding a WASM computation to its source, publication, and validation state.
- `WeightParityCheck` (PK: `entityId`) — Result of a parity comparison between computed weights and reference weights for a font family.
