import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace simulateMarketEntryOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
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
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isSimulated: {
      displayName: 'IsSimulated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    successScore: {
      displayName: 'SuccessScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Runs a market-entry operation in simulation mode to evaluate outcomes without committing to the production store.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isSimulated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly successScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a market-entry operation in simulation mode to evaluate outcomes without committing to the production store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: simulateMarketEntryOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<simulateMarketEntryOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a market-entry operation in simulation mode to evaluate outcomes without committing to the production store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} initiatedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isSimulated]
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"double">} [successScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface simulateMarketEntryOperation extends ActionDefinition<simulateMarketEntryOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'simulateMarketEntryOperation';
    description: 'Runs a market-entry operation in simulation mode to evaluate outcomes without committing to the production store.';
    displayName: 'Simulate Market-Entry Operation';
    modifiedEntities: {
      MarketEntryOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: simulateMarketEntryOperation.ParamsDefinition;
    rid: 'ri.action.simulate-market-entry-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'simulate-market-entry-operation';

    signatures: simulateMarketEntryOperation.Signatures;
  };
  apiName: 'simulateMarketEntryOperation';
  type: 'action';
  unsanitizedApiName: 'simulate-market-entry-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const simulateMarketEntryOperation: simulateMarketEntryOperation = {
  apiName: 'simulateMarketEntryOperation',
  type: 'action',
  unsanitizedApiName: 'simulate-market-entry-operation',
  osdkMetadata: $osdkMetadata,
};
