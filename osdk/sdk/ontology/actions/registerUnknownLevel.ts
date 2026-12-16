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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    numericRank: {
      displayName: 'NumericRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Register a previously unrecognized severity level, assigning it rank -1 and marking it as unknown rather than coercing it to :info.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isKnown: ActionParam.PrimitiveType<'boolean'>;

    readonly levelId: ActionParam.PrimitiveType<'string'>;

    readonly levelName: ActionParam.PrimitiveType<'string'>;

    readonly numericRank: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a previously unrecognized severity level, assigning it rank -1 and marking it as unknown rather than coercing it to :info.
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
 * Register a previously unrecognized severity level, assigning it rank -1 and marking it as unknown rather than coercing it to :info.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [checkId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isKnown
 * @param {ActionParam.PrimitiveType<"string">} levelId
 * @param {ActionParam.PrimitiveType<"string">} levelName
 * @param {ActionParam.PrimitiveType<"integer">} numericRank
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerUnknownLevel extends ActionDefinition<registerUnknownLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerUnknownLevel';
    description: 'Register a previously unrecognized severity level, assigning it rank -1 and marking it as unknown rather than coercing it to :info.';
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
