<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-voice — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-voice-v1`
- **Display Name**: Koe Voice Line Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `koeVoiceLineOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `koeVoiceLineOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KoePersona` (PK: `entityId`) — Registered voice persona profile for the Koe narrator actor, defining breathing cadence and delivery style constraints.
- `MurakumoJob` (PK: `entityId`) — Asynchronous TTS generation job submitted to the Murakumo compute backend for voice-line synthesis.
- `VoiceLine` (PK: `entityId`) — A single generated voice-line artifact awaiting judge evaluation before publication.
- `JudgeVerdict` (PK: `entityId`) — Evaluation verdict produced by the co-scientist tournament judge for a voice-line artifact.
- `LedgerEntry` (PK: `entityId`) — Append-only immutable ledger record capturing a governance event in the voice-line pipeline.
- `PublishedVoice` (PK: `entityId`) — A voice-line artifact that has passed all governance gates and is available for downstream consumption.
