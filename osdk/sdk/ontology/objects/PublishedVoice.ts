import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VoiceLine } from './VoiceLine.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PublishedVoice {
  export type PropertyKeys =
    | 'assetGraphUri'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lineId'
    | 'publishedAt'
    | 'publishedId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceVoiceLines: VoiceLine.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetGraphUri'
     */
    readonly assetGraphUri: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineId'
     */
    readonly lineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedId'
     */
    readonly publishedId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PublishedVoice, PublishedVoice.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublishedVoice.Props = keyof PublishedVoice.Props,
  > = $Osdk.Instance<PublishedVoice, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublishedVoice.Props = keyof PublishedVoice.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PublishedVoice extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PublishedVoice';
  primaryKeyApiName: 'publishedId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PublishedVoice.ObjectSet;
    props: PublishedVoice.Props;
    linksType: PublishedVoice.Links;
    strictProps: PublishedVoice.StrictProps;
    requiredProps: 'publishedId';
    apiName: 'PublishedVoice';
    description: 'A voice-line artifact that has passed governance and been published to the network-isekai asset graph.';
    displayName: 'Published Voice';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceVoiceLines: $ObjectMetadata.Link<VoiceLine, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'publishedId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetGraphUri'
       */
      assetGraphUri: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineId'
       */
      lineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedId'
       */
      publishedId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PublishedVoice';
    status: 'ACTIVE';
    titleProperty: 'publishedId';
    type: 'object';
    visibility: undefined;
  };
}

export const PublishedVoice = {
  type: 'object',
  apiName: 'PublishedVoice',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'publishedId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PublishedVoice',
  },
} satisfies PublishedVoice & { internalDoNotUseMetadata: { rid: string } } as PublishedVoice;
