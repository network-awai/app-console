import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerUnknownLevel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: true;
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filterId: {
      displayName: 'FilterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isKnown: {
      displayName: 'IsKnown';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    levelId: {
      displayName: 'LevelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    levelName: {
      displayName: 'LevelName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityRank: {
      displayName: 'SeverityRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records a previously unknown severity level with rank -1, preserving it without coercion to :info.
   */
  export interface Params {
    readonly checkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isKnown: ActionParam.PrimitiveType<'boolean'>;

    readonly levelId: ActionParam.PrimitiveType<'string'>;

    readonly levelName: ActionParam.PrimitiveType<'string'>;

    readonly severityRank: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a previously unknown severity level with rank -1, preserving it without coercion to :info.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerUnknownLevel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerUnknownLevel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a previously unknown severity level with rank -1, preserving it without coercion to :info.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [checkId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filterId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isKnown
 * @param {ActionParam.PrimitiveType<"string">} levelId
 * @param {ActionParam.PrimitiveType<"string">} levelName
 * @param {ActionParam.PrimitiveType<"integer">} severityRank
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerUnknownLevel extends ActionDefinition<registerUnknownLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerUnknownLevel';
    description: 'Records a previously unknown severity level with rank -1, preserving it without coercion to :info.';
    displayName: 'Register Unknown Level';
    modifiedEntities: {
      SeverityLevel: {
        created: true;
        modified: false;
      };
    };
    parameters: registerUnknownLevel.ParamsDefinition;
    rid: 'ri.action.register-unknown-level';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-unknown-level';

    signatures: registerUnknownLevel.Signatures;
  };
  apiName: 'registerUnknownLevel';
  type: 'action';
  unsanitizedApiName: 'register-unknown-level';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerUnknownLevel: registerUnknownLevel = {
  apiName: 'registerUnknownLevel',
  type: 'action',
  unsanitizedApiName: 'register-unknown-level',
  osdkMetadata: $osdkMetadata,
};
