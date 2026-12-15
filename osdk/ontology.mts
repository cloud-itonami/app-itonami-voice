import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-voice under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKoePersona = defineObject({
  apiName: "KoePersona",
  displayName: "Koe Persona",
  pluralDisplayName: "Koe Personas",
  description: "The voice-actor persona definition (コエ) loaded from resources/persona.edn, governing tone, breathing cadence, and delivery style.",
  primaryKeyPropertyApiName: "personaId",
  titlePropertyApiName: "personaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    personaId: str(),
    personaName: str(),
    breathingCadence: dbl(),
    rodYomiAvoidance: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVoiceLine = defineObject({
  apiName: "VoiceLine",
  displayName: "Voice Line",
  pluralDisplayName: "Voice Lines",
  description: "A single generated TTS voice-line artifact produced by the murakumo fleet for a given script segment.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    scriptText: str(),
    audioUri: str(),
    durationSeconds: dbl(),
    generationJobId: str(),
    generatedAt: ts(),
    personaId: str(),
    jobId: str(),
    entryId: str(),
    publishedId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJudgeVerdict = defineObject({
  apiName: "JudgeVerdict",
  displayName: "Judge Verdict",
  pluralDisplayName: "Judge Verdicts",
  description: "A scoring verdict from the co-scientist tournament judge, evaluating a voice line against persona fidelity and naturalness criteria.",
  primaryKeyPropertyApiName: "verdictId",
  titlePropertyApiName: "verdictId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verdictId: str(),
    lineId: str(),
    naturalnessScore: dbl(),
    personaFidelityScore: dbl(),
    passed: bool(),
    judgedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only ledger record capturing a governance event in the voice-actor pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    payloadHash: str(),
    sealed: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoJob = defineObject({
  apiName: "MurakumoJob",
  displayName: "Murakumo Generation Job",
  pluralDisplayName: "Murakumo Generation Jobs",
  description: "An async TTS generation job submitted to the murakumo fleet, tracked through the lease/tick/budget loop.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    status: str(),
    budgetTokens: int(),
    retryCount: int(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublishedVoice = defineObject({
  apiName: "PublishedVoice",
  displayName: "Published Voice",
  pluralDisplayName: "Published Voices",
  description: "A voice-line artifact that has passed governance and been published to the network-isekai asset graph.",
  primaryKeyPropertyApiName: "publishedId",
  titlePropertyApiName: "publishedId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publishedId: str(),
    lineId: str(),
    assetGraphUri: str(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPersonaGovernsVoiceLine = defineLink({
  apiName: "personaGovernsVoiceLine",
  one: {
    object: objKoePersona,
    metadata: {
      apiName: "voiceLines",
      displayName: "voiceLines",
      pluralDisplayName: "voiceLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceLine,
    metadata: {
      apiName: "governingPersona",
      displayName: "governingPersona",
      pluralDisplayName: "governingPersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "personaId",
});

export const linkVoiceLineJudgedBy = defineLink({
  apiName: "voiceLineJudgedBy",
  one: {
    object: objVoiceLine,
    metadata: {
      apiName: "judgeVerdicts",
      displayName: "judgeVerdicts",
      pluralDisplayName: "judgeVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJudgeVerdict,
    metadata: {
      apiName: "judgedVoiceLine",
      displayName: "judgedVoiceLine",
      pluralDisplayName: "judgedVoiceLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkMurakumoJobProduces = defineLink({
  apiName: "murakumoJobProduces",
  one: {
    object: objMurakumoJob,
    metadata: {
      apiName: "producedVoiceLines",
      displayName: "producedVoiceLines",
      pluralDisplayName: "producedVoiceLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceLine,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkLedgerRecordsEvent = defineLink({
  apiName: "ledgerRecordsEvent",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "recordedVoiceLines",
      displayName: "recordedVoiceLines",
      pluralDisplayName: "recordedVoiceLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceLine,
    metadata: {
      apiName: "sourceEvent",
      displayName: "sourceEvent",
      pluralDisplayName: "sourceEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkPublishedVoiceDerivesFrom = defineLink({
  apiName: "publishedVoiceDerivesFrom",
  one: {
    object: objPublishedVoice,
    metadata: {
      apiName: "sourceVoiceLines",
      displayName: "sourceVoiceLines",
      pluralDisplayName: "sourceVoiceLines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVoiceLine,
    metadata: {
      apiName: "publishedArtifact",
      displayName: "publishedArtifact",
      pluralDisplayName: "publishedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "publishedId",
});

export const actionRegisterKoePersona = defineCreateObjectAction({
  objectType: objKoePersona,
  apiName: "register-koe-persona",
  displayName: "Register Koe Persona",
  description: "Registers or updates a Koe persona definition from resources/persona.edn, enforcing breathing-cadence and rod-yomi-avoidance constraints.",
  status: "active",
  parameterConfiguration: {
    personaId: reqStr(),
    personaName: reqStr(),
    breathingCadence: reqDbl(),
    rodYomiAvoidance: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMurakumoJob = defineCreateObjectAction({
  objectType: objMurakumoJob,
  apiName: "submit-murakumo-job",
  displayName: "Submit Murakumo Job",
  description: "Submits an async TTS generation job to the murakumo fleet with token budget and retry policy, tracked via the durable outer loop.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    status: reqStr(),
    budgetTokens: reqInt(),
    retryCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionJudgeVoiceLine = defineCreateObjectAction({
  objectType: objJudgeVerdict,
  apiName: "judge-voice-line",
  displayName: "Judge Voice Line",
  description: "Runs the co-scientist tournament judge against a generated voice line, scoring naturalness and persona fidelity.",
  status: "active",
  parameterConfiguration: {
    verdictId: reqStr(),
    lineId: reqStr(),
    naturalnessScore: reqDbl(),
    personaFidelityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends a sealed, hash-verified governance event to the append-only ledger for auditability.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    sealed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishVoiceArtifact = defineCreateObjectAction({
  objectType: objPublishedVoice,
  apiName: "publish-voice-artifact",
  displayName: "Publish Voice Artifact",
  description: "Publishes a governance-approved voice line to the network-isekai asset graph as a sibling actor artifact.",
  status: "active",
  parameterConfiguration: {
    publishedId: reqStr(),
    lineId: reqStr(),
    assetGraphUri: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
