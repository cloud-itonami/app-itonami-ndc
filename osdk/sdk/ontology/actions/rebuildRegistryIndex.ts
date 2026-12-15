import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rebuildRegistryIndex {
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
    indexedAt: {
      displayName: 'IndexedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    indexKey: {
      displayName: 'IndexKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetRkey: {
      displayName: 'TargetRkey';
      multiplicity: false;
      nullable: false;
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
   * Rebuilds all secondary ATC index entries from current drug records, ensuring O(1) lookup consistency and detecting orphaned or stale index entries.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly indexKey: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetRkey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rebuilds all secondary ATC index entries from current drug records, ensuring O(1) lookup consistency and detecting orphaned or stale index entries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rebuildRegistryIndex.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rebuildRegistryIndex.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rebuilds all secondary ATC index entries from current drug records, ensuring O(1) lookup consistency and detecting orphaned or stale index entries.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} indexedAt
 * @param {ActionParam.PrimitiveType<"string">} indexKey
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"string">} targetRkey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rebuildRegistryIndex extends ActionDefinition<rebuildRegistryIndex.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildRegistryIndex';
    description: 'Rebuilds all secondary ATC index entries from current drug records, ensuring O(1) lookup consistency and detecting orphaned or stale index entries.';
    displayName: 'Rebuild Registry Index';
    modifiedEntities: {
      RegistryIndexEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: rebuildRegistryIndex.ParamsDefinition;
    rid: 'ri.action.rebuild-registry-index';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rebuild-registry-index';

    signatures: rebuildRegistryIndex.Signatures;
  };
  apiName: 'rebuildRegistryIndex';
  type: 'action';
  unsanitizedApiName: 'rebuild-registry-index';
  osdkMetadata: typeof $osdkMetadata;
}

export const rebuildRegistryIndex: rebuildRegistryIndex = {
  apiName: 'rebuildRegistryIndex',
  type: 'action',
  unsanitizedApiName: 'rebuild-registry-index',
  osdkMetadata: $osdkMetadata,
};
