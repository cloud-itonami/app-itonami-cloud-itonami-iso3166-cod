import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProcurementEntity {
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
    isConsortium: {
      displayName: 'IsConsortium';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifTaxId: {
      displayName: 'NifTaxId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preferenceTierScore: {
      displayName: 'PreferenceTierScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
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
   * Registers a new economic operator in the DRC market-entry registry, triggering initial governor checks and NIF/DGI tax-id validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsortium?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly nifTaxId: ActionParam.PrimitiveType<'string'>;

    readonly preferenceTierScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new economic operator in the DRC market-entry registry, triggering initial governor checks and NIF/DGI tax-id validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProcurementEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProcurementEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new economic operator in the DRC market-entry registry, triggering initial governor checks and NIF/DGI tax-id validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsortium]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} nifTaxId
 * @param {ActionParam.PrimitiveType<"double">} [preferenceTierScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} [registryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProcurementEntity extends ActionDefinition<registerProcurementEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProcurementEntity';
    description: 'Registers a new economic operator in the DRC market-entry registry, triggering initial governor checks and NIF/DGI tax-id validation.';
    displayName: 'Register Procurement Entity';
    modifiedEntities: {
      ProcurementEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProcurementEntity.ParamsDefinition;
    rid: 'ri.action.register-procurement-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-procurement-entity';

    signatures: registerProcurementEntity.Signatures;
  };
  apiName: 'registerProcurementEntity';
  type: 'action';
  unsanitizedApiName: 'register-procurement-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProcurementEntity: registerProcurementEntity = {
  apiName: 'registerProcurementEntity',
  type: 'action',
  unsanitizedApiName: 'register-procurement-entity',
  osdkMetadata: $osdkMetadata,
};
