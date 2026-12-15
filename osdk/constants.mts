export const REPO_FULL_NAME = "cloud-itonami/app-itonami-voice" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-voice-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.koevoiceactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVoice" as const;
export const ONTOLOGY_DISPLAY_NAME = "Koe Voice-Line Generation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the gftd-voice-actor pipeline: persona-driven TTS voice-line generation via sealed intelligence, co-scientist tournament judging, and append-only ledger governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/koe-voice-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KoePersona": "personaId",
  "VoiceLine": "lineId",
  "JudgeVerdict": "verdictId",
  "LedgerEntry": "entryId",
  "MurakumoJob": "jobId",
  "PublishedVoice": "publishedId"
} as const;
export const ACTION_BINDINGS = {
  "register-koe-persona": {
    "objectType": "KoePersona",
    "primaryKey": "personaId"
  },
  "submit-murakumo-job": {
    "objectType": "MurakumoJob",
    "primaryKey": "jobId"
  },
  "judge-voice-line": {
    "objectType": "JudgeVerdict",
    "primaryKey": "verdictId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entryId"
  },
  "publish-voice-artifact": {
    "objectType": "PublishedVoice",
    "primaryKey": "publishedId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
