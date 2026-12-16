<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ndc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ndc-v1`
- **Display Name**: NDC Drug Code Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ndcDrugCodeRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ndcDrugCodeRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DrugRecord` (PK: `entityId`) — A registered pharmaceutical product entry keyed by NDC (primary) or ATC (secondary index).
- `ManufacturerEntity` (PK: `entityId`) — A pharmaceutical manufacturer or distributor registered in the drug-code registry.
- `DosageFormCatalog` (PK: `entityId`) — Reference catalog entry for a pharmaceutical dosage form (tablet, capsule, solution, etc.).
- `AtcClassification` (PK: `entityId`) — WHO Anatomical Therapeutic Chemical classification node used to categorize drug records.
- `LookupSession` (PK: `entityId`) — An ephemeral session tracking a drug-code lookup request by NDC or ATC.
- `RegistryIndexEntry` (PK: `entityId`) — A secondary index entry mapping a code (NDC or ATC) to a drug record for fast retrieval.
