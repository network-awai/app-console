import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LogEntry } from './LogEntry.js';
import type { SeverityFilter } from './SeverityFilter.js';
import type { SeverityParityCheck } from './SeverityParityCheck.js';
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

export namespace SeverityLevel {
  export type PropertyKeys =
    | 'checkId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'filterId'
    | 'governanceStatus'
    | 'isKnown'
    | 'levelId'
    | 'levelName'
    | 'severityRank'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly severityLevel: $SingleLinkAccessor<LogEntry>;
    readonly severityLevelRef4: $SingleLinkAccessor<SeverityFilter>;
    readonly severityLevelRef5: $SingleLinkAccessor<SeverityParityCheck>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'] | undefined;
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
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilterId'
     */
    readonly filterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsKnown'
     */
    readonly isKnown: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LevelId'
     */
    readonly levelId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LevelName'
     */
    readonly levelName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityRank'
     */
    readonly severityRank: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SeverityLevel, SeverityLevel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeverityLevel.Props = keyof SeverityLevel.Props,
  > = $Osdk.Instance<SeverityLevel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeverityLevel.Props = keyof SeverityLevel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeverityLevel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeverityLevel';
  primaryKeyApiName: 'levelId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeverityLevel.ObjectSet;
    props: SeverityLevel.Props;
    linksType: SeverityLevel.Links;
    strictProps: SeverityLevel.StrictProps;
    requiredProps: 'levelId';
    apiName: 'SeverityLevel';
    description: 'A named severity rank (e.g. :error, :warn, :info) with a numeric ordinal. Unknown levels rank -1 and are excluded from filters.';
    displayName: 'Severity Level';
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
      severityLevel: $ObjectMetadata.Link<LogEntry, false>;
      severityLevelRef4: $ObjectMetadata.Link<SeverityFilter, false>;
      severityLevelRef5: $ObjectMetadata.Link<SeverityParityCheck, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'levelId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilterId'
       */
      filterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsKnown'
       */
      isKnown: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LevelId'
       */
      levelId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LevelName'
       */
      levelName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityRank'
       */
      severityRank: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.SeverityLevel';
    status: 'ACTIVE';
    titleProperty: 'levelId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeverityLevel = {
  type: 'object',
  apiName: 'SeverityLevel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'levelId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeverityLevel',
  },
} satisfies SeverityLevel & { internalDoNotUseMetadata: { rid: string } } as SeverityLevel;
