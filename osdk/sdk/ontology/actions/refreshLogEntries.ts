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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    message: {
      displayName: 'Message';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerId: {
      displayName: 'ProviderId';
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
    sourceRef: {
      displayName: 'SourceRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Re-invokes the host-supplied log/read provider to fetch the latest batch of log entries.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly message: ActionParam.PrimitiveType<'string'>;

    readonly providerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sequenceNumber: ActionParam.PrimitiveType<'integer'>;

    readonly sourceRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly timestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-invokes the host-supplied log/read provider to fetch the latest batch of log entries.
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
 * Re-invokes the host-supplied log/read provider to fetch the latest batch of log entries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} message
 * @param {ActionParam.PrimitiveType<"string">} [providerId]
 * @param {ActionParam.PrimitiveType<"integer">} sequenceNumber
 * @param {ActionParam.PrimitiveType<"string">} [sourceRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} timestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshLogEntries extends ActionDefinition<refreshLogEntries.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshLogEntries';
    description: 'Re-invokes the host-supplied log/read provider to fetch the latest batch of log entries.';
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
