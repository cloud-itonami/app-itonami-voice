import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerKoePersona {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    breathingCadence: {
      displayName: 'BreathingCadence';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    personaId: {
      displayName: 'PersonaId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personaName: {
      displayName: 'PersonaName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rodYomiAvoidance: {
      displayName: 'RodYomiAvoidance';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
  };

  /**
   * Registers or updates a Koe persona definition from resources/persona.edn, enforcing breathing-cadence and rod-yomi-avoidance constraints.
   */
  export interface Params {
    readonly breathingCadence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly personaId: ActionParam.PrimitiveType<'string'>;

    readonly personaName: ActionParam.PrimitiveType<'string'>;

    readonly rodYomiAvoidance: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates a Koe persona definition from resources/persona.edn, enforcing breathing-cadence and rod-yomi-avoidance constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerKoePersona.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerKoePersona.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates a Koe persona definition from resources/persona.edn, enforcing breathing-cadence and rod-yomi-avoidance constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} breathingCadence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} personaId
 * @param {ActionParam.PrimitiveType<"string">} personaName
 * @param {ActionParam.PrimitiveType<"boolean">} rodYomiAvoidance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerKoePersona extends ActionDefinition<registerKoePersona.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerKoePersona';
    description: 'Registers or updates a Koe persona definition from resources/persona.edn, enforcing breathing-cadence and rod-yomi-avoidance constraints.';
    displayName: 'Register Koe Persona';
    modifiedEntities: {
      KoePersona: {
        created: true;
        modified: false;
      };
    };
    parameters: registerKoePersona.ParamsDefinition;
    rid: 'ri.action.register-koe-persona';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-koe-persona';

    signatures: registerKoePersona.Signatures;
  };
  apiName: 'registerKoePersona';
  type: 'action';
  unsanitizedApiName: 'register-koe-persona';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerKoePersona: registerKoePersona = {
  apiName: 'registerKoePersona',
  type: 'action',
  unsanitizedApiName: 'register-koe-persona',
  osdkMetadata: $osdkMetadata,
};
