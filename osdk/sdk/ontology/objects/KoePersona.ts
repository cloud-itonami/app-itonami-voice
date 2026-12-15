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

export namespace KoePersona {
  export type PropertyKeys =
    | 'breathingCadence'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'personaId'
    | 'personaName'
    | 'rodYomiAvoidance'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly voiceLines: VoiceLine.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BreathingCadence'
     */
    readonly breathingCadence: $PropType['double'] | undefined;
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
     *   display name: 'PersonaId'
     */
    readonly personaId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PersonaName'
     */
    readonly personaName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RodYomiAvoidance'
     */
    readonly rodYomiAvoidance: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<KoePersona, KoePersona.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KoePersona.Props = keyof KoePersona.Props,
  > = $Osdk.Instance<KoePersona, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KoePersona.Props = keyof KoePersona.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KoePersona extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KoePersona';
  primaryKeyApiName: 'personaId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KoePersona.ObjectSet;
    props: KoePersona.Props;
    linksType: KoePersona.Links;
    strictProps: KoePersona.StrictProps;
    requiredProps: 'personaId';
    apiName: 'KoePersona';
    description: 'The voice-actor persona definition (コエ) loaded from resources/persona.edn, governing tone, breathing cadence, and delivery style.';
    displayName: 'Koe Persona';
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
      voiceLines: $ObjectMetadata.Link<VoiceLine, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'personaId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BreathingCadence'
       */
      breathingCadence: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'PersonaId'
       */
      personaId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaName'
       */
      personaName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RodYomiAvoidance'
       */
      rodYomiAvoidance: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.KoePersona';
    status: 'ACTIVE';
    titleProperty: 'personaId';
    type: 'object';
    visibility: undefined;
  };
}

export const KoePersona = {
  type: 'object',
  apiName: 'KoePersona',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'personaId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KoePersona',
  },
} satisfies KoePersona & { internalDoNotUseMetadata: { rid: string } } as KoePersona;
