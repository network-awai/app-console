import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConsolePage } from './ConsolePage.js';
import type { SeverityLevel } from './SeverityLevel.js';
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

export namespace SeverityFilter {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filterId'
    | 'filterName'
    | 'governanceStatus'
    | 'isActive'
    | 'minSeverityRank'
    | 'pageId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly levels: SeverityLevel.ObjectSet;
    readonly severityFilter: $SingleLinkAccessor<ConsolePage>;
  }

  export interface Props {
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
     *   display name: 'FilterId'
     */
    readonly filterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FilterName'
     */
    readonly filterName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinSeverityRank'
     */
    readonly minSeverityRank: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SeverityFilter, SeverityFilter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeverityFilter.Props = keyof SeverityFilter.Props,
  > = $Osdk.Instance<SeverityFilter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeverityFilter.Props = keyof SeverityFilter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeverityFilter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeverityFilter';
  primaryKeyApiName: 'filterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeverityFilter.ObjectSet;
    props: SeverityFilter.Props;
    linksType: SeverityFilter.Links;
    strictProps: SeverityFilter.StrictProps;
    requiredProps: 'filterId';
    apiName: 'SeverityFilter';
    description: "A named filter predicate over severity ranks, used to query 'warn and worse' or similar thresholds.";
    displayName: 'Severity Filter';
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
      levels: $ObjectMetadata.Link<SeverityLevel, true>;
      severityFilter: $ObjectMetadata.Link<ConsolePage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'filterId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'FilterId'
       */
      filterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilterName'
       */
      filterName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinSeverityRank'
       */
      minSeverityRank: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SeverityFilter';
    status: 'ACTIVE';
    titleProperty: 'filterId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeverityFilter = {
  type: 'object',
  apiName: 'SeverityFilter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'filterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeverityFilter',
  },
} satisfies SeverityFilter & { internalDoNotUseMetadata: { rid: string } } as SeverityFilter;
