import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderConsolePage {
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
    lastRenderedAt: {
      displayName: 'LastRenderedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    pageId: {
      displayName: 'PageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pageName: {
      displayName: 'PageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routePath: {
      displayName: 'RoutePath';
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
   * Triggers a re-render of the console page using the currently active severity filter and latest log entries.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRenderedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly pageId: ActionParam.PrimitiveType<'string'>;

    readonly pageName: ActionParam.PrimitiveType<'string'>;

    readonly routePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a re-render of the console page using the currently active severity filter and latest log entries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderConsolePage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderConsolePage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a re-render of the console page using the currently active severity filter and latest log entries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRenderedAt
 * @param {ActionParam.PrimitiveType<"string">} pageId
 * @param {ActionParam.PrimitiveType<"string">} pageName
 * @param {ActionParam.PrimitiveType<"string">} routePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderConsolePage extends ActionDefinition<renderConsolePage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderConsolePage';
    description: 'Triggers a re-render of the console page using the currently active severity filter and latest log entries.';
    displayName: 'Render Console Page';
    modifiedEntities: {
      ConsolePage: {
        created: true;
        modified: false;
      };
    };
    parameters: renderConsolePage.ParamsDefinition;
    rid: 'ri.action.render-console-page';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-console-page';

    signatures: renderConsolePage.Signatures;
  };
  apiName: 'renderConsolePage';
  type: 'action';
  unsanitizedApiName: 'render-console-page';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderConsolePage: renderConsolePage = {
  apiName: 'renderConsolePage',
  type: 'action',
  unsanitizedApiName: 'render-console-page',
  osdkMetadata: $osdkMetadata,
};
