import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace judgeVoiceLine {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgedAt: {
      displayName: 'JudgedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineId: {
      displayName: 'LineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    naturalnessScore: {
      displayName: 'NaturalnessScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    personaFidelityScore: {
      displayName: 'PersonaFidelityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verdictId: {
      displayName: 'VerdictId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs the co-scientist tournament judge against a generated voice line, scoring naturalness and persona fidelity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly judgedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineId: ActionParam.PrimitiveType<'string'>;

    readonly naturalnessScore: ActionParam.PrimitiveType<'double'>;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly personaFidelityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the co-scientist tournament judge against a generated voice line, scoring naturalness and persona fidelity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: judgeVoiceLine.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<judgeVoiceLine.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the co-scientist tournament judge against a generated voice line, scoring naturalness and persona fidelity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [judgedAt]
 * @param {ActionParam.PrimitiveType<"string">} lineId
 * @param {ActionParam.PrimitiveType<"double">} naturalnessScore
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"double">} personaFidelityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictId
 */
export interface judgeVoiceLine extends ActionDefinition<judgeVoiceLine.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'judgeVoiceLine';
    description: 'Runs the co-scientist tournament judge against a generated voice line, scoring naturalness and persona fidelity.';
    displayName: 'Judge Voice Line';
    modifiedEntities: {
      JudgeVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: judgeVoiceLine.ParamsDefinition;
    rid: 'ri.action.judge-voice-line';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'judge-voice-line';

    signatures: judgeVoiceLine.Signatures;
  };
  apiName: 'judgeVoiceLine';
  type: 'action';
  unsanitizedApiName: 'judge-voice-line';
  osdkMetadata: typeof $osdkMetadata;
}

export const judgeVoiceLine: judgeVoiceLine = {
  apiName: 'judgeVoiceLine',
  type: 'action',
  unsanitizedApiName: 'judge-voice-line',
  osdkMetadata: $osdkMetadata,
};
