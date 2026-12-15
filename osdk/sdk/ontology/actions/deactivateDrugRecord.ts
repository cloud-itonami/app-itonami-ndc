import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateDrugRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    atcCode: {
      displayName: 'AtcCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dosageForm: {
      displayName: 'DosageForm';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    drugName: {
      displayName: 'DrugName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    manufacturer: {
      displayName: 'Manufacturer';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ndcCode: {
      displayName: 'NdcCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    strength: {
      displayName: 'Strength';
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
   * Marks a drug record as inactive in the registry without deleting it, preserving historical lookup capability while preventing new registrations against the same code.
   */
  export interface Params {
    readonly atcCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageForm?: ActionParam.PrimitiveType<'string'> | null;

    readonly drugName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manufacturer?: ActionParam.PrimitiveType<'string'> | null;

    readonly ndcCode: ActionParam.PrimitiveType<'string'>;

    readonly strength?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a drug record as inactive in the registry without deleting it, preserving historical lookup capability while preventing new registrations against the same code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateDrugRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateDrugRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a drug record as inactive in the registry without deleting it, preserving historical lookup capability while preventing new registrations against the same code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} atcCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dosageForm]
 * @param {ActionParam.PrimitiveType<"string">} drugName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [manufacturer]
 * @param {ActionParam.PrimitiveType<"string">} ndcCode
 * @param {ActionParam.PrimitiveType<"string">} [strength]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateDrugRecord extends ActionDefinition<deactivateDrugRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateDrugRecord';
    description: 'Marks a drug record as inactive in the registry without deleting it, preserving historical lookup capability while preventing new registrations against the same code.';
    displayName: 'Deactivate Drug Record';
    modifiedEntities: {
      DrugRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateDrugRecord.ParamsDefinition;
    rid: 'ri.action.deactivate-drug-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-drug-record';

    signatures: deactivateDrugRecord.Signatures;
  };
  apiName: 'deactivateDrugRecord';
  type: 'action';
  unsanitizedApiName: 'deactivate-drug-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateDrugRecord: deactivateDrugRecord = {
  apiName: 'deactivateDrugRecord',
  type: 'action',
  unsanitizedApiName: 'deactivate-drug-record',
  osdkMetadata: $osdkMetadata,
};
