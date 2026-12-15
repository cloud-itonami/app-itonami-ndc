import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshAtcClassification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    atcCode: {
      displayName: 'AtcCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    atcLevel: {
      displayName: 'AtcLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    classificationName: {
      displayName: 'ClassificationName';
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
    drugCount: {
      displayName: 'DrugCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    parentCode: {
      displayName: 'ParentCode';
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
   * Syncs the ATC classification hierarchy from WHO source data, updating drug counts and validating parent-child relationships across all levels.
   */
  export interface Params {
    readonly atcCode: ActionParam.PrimitiveType<'string'>;

    readonly atcLevel: ActionParam.PrimitiveType<'integer'>;

    readonly classificationName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drugCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly parentCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Syncs the ATC classification hierarchy from WHO source data, updating drug counts and validating parent-child relationships across all levels.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshAtcClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshAtcClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Syncs the ATC classification hierarchy from WHO source data, updating drug counts and validating parent-child relationships across all levels.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} atcCode
 * @param {ActionParam.PrimitiveType<"integer">} atcLevel
 * @param {ActionParam.PrimitiveType<"string">} classificationName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [drugCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [parentCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshAtcClassification extends ActionDefinition<refreshAtcClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshAtcClassification';
    description: 'Syncs the ATC classification hierarchy from WHO source data, updating drug counts and validating parent-child relationships across all levels.';
    displayName: 'Refresh ATC Classification';
    modifiedEntities: {
      AtcClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshAtcClassification.ParamsDefinition;
    rid: 'ri.action.refresh-atc-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-atc-classification';

    signatures: refreshAtcClassification.Signatures;
  };
  apiName: 'refreshAtcClassification';
  type: 'action';
  unsanitizedApiName: 'refresh-atc-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshAtcClassification: refreshAtcClassification = {
  apiName: 'refreshAtcClassification',
  type: 'action',
  unsanitizedApiName: 'refresh-atc-classification',
  osdkMetadata: $osdkMetadata,
};
