import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDrugRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    atcCode: {
      displayName: 'AtcCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    dosageFormCode: {
      displayName: 'DosageFormCode';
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
    ndcCode: {
      displayName: 'NdcCode';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    strengthUnit: {
      displayName: 'StrengthUnit';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    strengthValue: {
      displayName: 'StrengthValue';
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
   * Register a new pharmaceutical product in the drug-code registry with NDC (primary) or ATC (secondary) as the key.
   */
  export interface Params {
    readonly atcCode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageFormCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly drugName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ndcCode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly strengthUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly strengthValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new pharmaceutical product in the drug-code registry with NDC (primary) or ATC (secondary) as the key.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDrugRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDrugRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new pharmaceutical product in the drug-code registry with NDC (primary) or ATC (secondary) as the key.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} atcCode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dosageFormCode]
 * @param {ActionParam.PrimitiveType<"string">} drugName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ndcCode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [strengthUnit]
 * @param {ActionParam.PrimitiveType<"double">} [strengthValue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDrugRecord extends ActionDefinition<registerDrugRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDrugRecord';
    description: 'Register a new pharmaceutical product in the drug-code registry with NDC (primary) or ATC (secondary) as the key.';
    displayName: 'Register Drug Record';
    modifiedEntities: {
      DrugRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDrugRecord.ParamsDefinition;
    rid: 'ri.action.register-drug-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-drug-record';

    signatures: registerDrugRecord.Signatures;
  };
  apiName: 'registerDrugRecord';
  type: 'action';
  unsanitizedApiName: 'register-drug-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDrugRecord: registerDrugRecord = {
  apiName: 'registerDrugRecord',
  type: 'action',
  unsanitizedApiName: 'register-drug-record',
  osdkMetadata: $osdkMetadata,
};
