import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishVoiceArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetGraphUri: {
      displayName: 'AssetGraphUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lineId: {
      displayName: 'LineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    publishedId: {
      displayName: 'PublishedId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Publishes a governance-approved voice line to the network-isekai asset graph as a sibling actor artifact.
   */
  export interface Params {
    readonly assetGraphUri: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lineId: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly publishedId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a governance-approved voice line to the network-isekai asset graph as a sibling actor artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishVoiceArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishVoiceArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a governance-approved voice line to the network-isekai asset graph as a sibling actor artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetGraphUri
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lineId
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} publishedId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishVoiceArtifact extends ActionDefinition<publishVoiceArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishVoiceArtifact';
    description: 'Publishes a governance-approved voice line to the network-isekai asset graph as a sibling actor artifact.';
    displayName: 'Publish Voice Artifact';
    modifiedEntities: {
      PublishedVoice: {
        created: true;
        modified: false;
      };
    };
    parameters: publishVoiceArtifact.ParamsDefinition;
    rid: 'ri.action.publish-voice-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-voice-artifact';

    signatures: publishVoiceArtifact.Signatures;
  };
  apiName: 'publishVoiceArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-voice-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishVoiceArtifact: publishVoiceArtifact = {
  apiName: 'publishVoiceArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-voice-artifact',
  osdkMetadata: $osdkMetadata,
};
