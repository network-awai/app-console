import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshLogEntries {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
      nullable: false;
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
    isFilteredOut: {
      displayName: 'IsFilteredOut';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    message: {
      displayName: 'Message';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    providerId: {
      displayName: 'ProviderId';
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
    sequenceNumber: {
      displayName: 'SequenceNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    severityRank: {
      displayName: 'SeverityRank';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    timestamp: {
      displayName: 'Timestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Pull new log entries from the active provider, preserving colliding timestamps as distinct entries via the [timestamp, seq] composite key.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFilteredOut?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly message: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly providerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sequenceNumber: ActionParam.PrimitiveType<'integer'>;

    readonly severityRank?: ActionParam.PrimitiveType<'integer'> | null;

    readonly timestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pull new log entries from the active provider, preserving colliding timestamps as distinct entries via the [timestamp, seq] composite key.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshLogEntries.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshLogEntries.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pull new log entries from the active provider, preserving colliding timestamps as distinct entries via the [timestamp, seq] composite key.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filterId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFilteredOut]
 * @param {ActionParam.PrimitiveType<"string">} message
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [providerId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} sequenceNumber
 * @param {ActionParam.PrimitiveType<"integer">} [severityRank]
 * @param {ActionParam.PrimitiveType<"timestamp">} timestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshLogEntries extends ActionDefinition<refreshLogEntries.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshLogEntries';
    description: 'Pull new log entries from the active provider, preserving colliding timestamps as distinct entries via the [timestamp, seq] composite key.';
    displayName: 'Refresh Log Entries';
    modifiedEntities: {
      LogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshLogEntries.ParamsDefinition;
    rid: 'ri.action.refresh-log-entries';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-log-entries';

    signatures: refreshLogEntries.Signatures;
  };
  apiName: 'refreshLogEntries';
  type: 'action';
  unsanitizedApiName: 'refresh-log-entries';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshLogEntries: refreshLogEntries = {
  apiName: 'refreshLogEntries',
  type: 'action',
  unsanitizedApiName: 'refresh-log-entries',
  osdkMetadata: $osdkMetadata,
};
