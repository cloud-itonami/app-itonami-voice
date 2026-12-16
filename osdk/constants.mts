export const REPO_FULL_NAME = "cloud-itonami/app-itonami-voice" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-voice-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.koevoicelineontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVoice" as const;
export const ONTOLOGY_DISPLAY_NAME = "Koe Voice Line Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the gftd-voice-actor TTS voice-line generation loop, covering persona registration, Murakumo job lifecycle, judge verdicts, ledger entries, and published voice artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "koeVoiceLineOntologyToRepositoryAnchor",
    "fromObject": "KoePersona",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "koeVoiceLineOntologyToCanonicalParent",
    "fromObject": "KoePersona",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/koe-voice-line-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KoePersona": "entityId",
  "MurakumoJob": "entityId",
  "VoiceLine": "entityId",
  "JudgeVerdict": "entityId",
  "LedgerEntry": "entityId",
  "PublishedVoice": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-koe-persona": {
    "objectType": "KoePersona",
    "primaryKey": "entityId"
  },
  "submit-murakumo-job": {
    "objectType": "MurakumoJob",
    "primaryKey": "entityId"
  },
  "judge-voice-line": {
    "objectType": "JudgeVerdict",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "publish-voice-artifact": {
    "objectType": "PublishedVoice",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
