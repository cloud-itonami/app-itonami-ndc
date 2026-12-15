import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lookupByCode {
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
    matchedEntityId: {
      displayName: 'MatchedEntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    queriedAt: {
      displayName: 'QueriedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    queryCode: {
      displayName: 'QueryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    queryType: {
      displayName: 'QueryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolutionPath: {
      displayName: 'ResolutionPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resultFound: {
      displayName: 'ResultFound';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Performs a code lookup against the registry, attempting NDC resolution first and falling back to ATC if no NDC match is found. Creates a LookupSession record tracking the resolutio
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matchedEntityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly queriedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly queryCode: ActionParam.PrimitiveType<'string'>;

    readonly queryType: ActionParam.PrimitiveType<'string'>;

    readonly resolutionPath: ActionParam.PrimitiveType<'string'>;

    readonly resultFound?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs a code lookup against the registry, attempting NDC resolution first and falling back to ATC if no NDC match is found. Creates a LookupSession record tracking the resolutio
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lookupByCode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lookupByCode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs a code lookup against the registry, attempting NDC resolution first and falling back to ATC if no NDC match is found. Creates a LookupSession record tracking the resolutio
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
 * @param {ActionParam.PrimitiveType<"string">} [matchedEntityId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [queriedAt]
 * @param {ActionParam.PrimitiveType<"string">} queryCode
 * @param {ActionParam.PrimitiveType<"string">} queryType
 * @param {ActionParam.PrimitiveType<"string">} resolutionPath
 * @param {ActionParam.PrimitiveType<"boolean">} [resultFound]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface lookupByCode extends ActionDefinition<lookupByCode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lookupByCode';
    description: 'Performs a code lookup against the registry, attempting NDC resolution first and falling back to ATC if no NDC match is found. Creates a LookupSession record tracking the resolutio';
    displayName: 'Lookup by Code';
    modifiedEntities: {
      LookupSession: {
        created: true;
        modified: false;
      };
    };
    parameters: lookupByCode.ParamsDefinition;
    rid: 'ri.action.lookup-by-code';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lookup-by-code';

    signatures: lookupByCode.Signatures;
  };
  apiName: 'lookupByCode';
  type: 'action';
  unsanitizedApiName: 'lookup-by-code';
  osdkMetadata: typeof $osdkMetadata;
}

export const lookupByCode: lookupByCode = {
  apiName: 'lookupByCode',
  type: 'action',
  unsanitizedApiName: 'lookup-by-code',
  osdkMetadata: $osdkMetadata,
};
