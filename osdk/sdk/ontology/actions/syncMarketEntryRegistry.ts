import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncMarketEntryRegistry {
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryVersion: {
      displayName: 'RegistryVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    storeBackend: {
      displayName: 'StoreBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalEntities: {
      displayName: 'TotalEntities';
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
   * Synchronizes the registry state with the underlying MemStore or DatomicStore backend.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly registryVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly storeBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalEntities: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the registry state with the underlying MemStore or DatomicStore backend.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncMarketEntryRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncMarketEntryRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the registry state with the underlying MemStore or DatomicStore backend.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSyncedAt
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"integer">} [registryVersion]
 * @param {ActionParam.PrimitiveType<"string">} [storeBackend]
 * @param {ActionParam.PrimitiveType<"integer">} totalEntities
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncMarketEntryRegistry extends ActionDefinition<syncMarketEntryRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncMarketEntryRegistry';
    description: 'Synchronizes the registry state with the underlying MemStore or DatomicStore backend.';
    displayName: 'Sync Market-Entry Registry';
    modifiedEntities: {
      MarketEntryRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: syncMarketEntryRegistry.ParamsDefinition;
    rid: 'ri.action.sync-market-entry-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-market-entry-registry';

    signatures: syncMarketEntryRegistry.Signatures;
  };
  apiName: 'syncMarketEntryRegistry';
  type: 'action';
  unsanitizedApiName: 'sync-market-entry-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncMarketEntryRegistry: syncMarketEntryRegistry = {
  apiName: 'syncMarketEntryRegistry',
  type: 'action',
  unsanitizedApiName: 'sync-market-entry-registry',
  osdkMetadata: $osdkMetadata,
};
