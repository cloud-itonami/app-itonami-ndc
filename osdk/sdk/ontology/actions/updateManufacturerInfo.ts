import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateManufacturerInfo {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCode: {
      displayName: 'CountryCode';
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
    manufacturerName: {
      displayName: 'ManufacturerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ndcLabelerCode: {
      displayName: 'NdcLabelerCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalProducts: {
      displayName: 'TotalProducts';
      multiplicity: false;
      nullable: true;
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
   * Updates manufacturer details including name, country code, and NDC labeler code. Recalculates total product count across associated drug records.
   */
  export interface Params {
    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manufacturerName: ActionParam.PrimitiveType<'string'>;

    readonly ndcLabelerCode: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalProducts?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates manufacturer details including name, country code, and NDC labeler code. Recalculates total product count across associated drug records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateManufacturerInfo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateManufacturerInfo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates manufacturer details including name, country code, and NDC labeler code. Recalculates total product count across associated drug records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manufacturerName
 * @param {ActionParam.PrimitiveType<"string">} ndcLabelerCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"integer">} [totalProducts]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateManufacturerInfo extends ActionDefinition<updateManufacturerInfo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateManufacturerInfo';
    description: 'Updates manufacturer details including name, country code, and NDC labeler code. Recalculates total product count across associated drug records.';
    displayName: 'Update Manufacturer Info';
    modifiedEntities: {
      ManufacturerEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: updateManufacturerInfo.ParamsDefinition;
    rid: 'ri.action.update-manufacturer-info';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-manufacturer-info';

    signatures: updateManufacturerInfo.Signatures;
  };
  apiName: 'updateManufacturerInfo';
  type: 'action';
  unsanitizedApiName: 'update-manufacturer-info';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateManufacturerInfo: updateManufacturerInfo = {
  apiName: 'updateManufacturerInfo',
  type: 'action',
  unsanitizedApiName: 'update-manufacturer-info',
  osdkMetadata: $osdkMetadata,
};
