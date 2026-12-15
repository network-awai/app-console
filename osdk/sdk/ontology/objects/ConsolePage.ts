import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeverityFilter } from './SeverityFilter.js';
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

export namespace ConsolePage {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastRenderedAt'
    | 'pageId'
    | 'pageName'
    | 'routePath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly pages: SeverityFilter.ObjectSet;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRenderedAt'
     */
    readonly lastRenderedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PageName'
     */
    readonly pageName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutePath'
     */
    readonly routePath: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ConsolePage, ConsolePage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsolePage.Props = keyof ConsolePage.Props,
  > = $Osdk.Instance<ConsolePage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsolePage.Props = keyof ConsolePage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConsolePage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConsolePage';
  primaryKeyApiName: 'pageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConsolePage.ObjectSet;
    props: ConsolePage.Props;
    linksType: ConsolePage.Links;
    strictProps: ConsolePage.StrictProps;
    requiredProps: 'pageId';
    apiName: 'ConsolePage';
    description: 'A rendered page in the app-console UI that displays log entries filtered by severity.';
    displayName: 'Console Page';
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
      pages: $ObjectMetadata.Link<SeverityFilter, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pageId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRenderedAt'
       */
      lastRenderedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageName'
       */
      pageName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutePath'
       */
      routePath: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ConsolePage';
    status: 'ACTIVE';
    titleProperty: 'pageId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConsolePage = {
  type: 'object',
  apiName: 'ConsolePage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConsolePage',
  },
} satisfies ConsolePage & { internalDoNotUseMetadata: { rid: string } } as ConsolePage;
