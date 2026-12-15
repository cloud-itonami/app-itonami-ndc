import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DosageFormCatalog } from './DosageFormCatalog.js';
import type { ManufacturerEntity } from './ManufacturerEntity.js';
import type { AtcClassification } from './AtcClassification.js';
import type { RegistryIndexEntry } from './RegistryIndexEntry.js';
import type { LookupSession } from './LookupSession.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DrugRecord {
  export type PropertyKeys =
    | 'atcCode'
    | 'createdAt'
    | 'dosageForm'
    | 'drugName'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'manufacturer'
    | 'ndcCode'
    | 'strength'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly classifications: AtcClassification.ObjectSet;
    readonly dosageForms: DosageFormCatalog.ObjectSet;
    readonly indexEntries: RegistryIndexEntry.ObjectSet;
    readonly lookupSessions: $SingleLinkAccessor<LookupSession>;
    readonly producedDrugs: ManufacturerEntity.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AtcCode'
     */
    readonly atcCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DosageForm'
     */
    readonly dosageForm: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DrugName'
     */
    readonly drugName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Manufacturer'
     */
    readonly manufacturer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NdcCode'
     */
    readonly ndcCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Strength'
     */
    readonly strength: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DrugRecord, DrugRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrugRecord.Props = keyof DrugRecord.Props,
  > = $Osdk.Instance<DrugRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrugRecord.Props = keyof DrugRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DrugRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DrugRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DrugRecord.ObjectSet;
    props: DrugRecord.Props;
    linksType: DrugRecord.Links;
    strictProps: DrugRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DrugRecord';
    description: 'A registered pharmaceutical product entry in the NDC registry, identified by NDC code (primary) or ATC code (secondary). Each drug may appear as two rkey entries when both codes ar';
    displayName: 'Drug Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      classifications: $ObjectMetadata.Link<AtcClassification, true>;
      dosageForms: $ObjectMetadata.Link<DosageFormCatalog, true>;
      indexEntries: $ObjectMetadata.Link<RegistryIndexEntry, true>;
      lookupSessions: $ObjectMetadata.Link<LookupSession, false>;
      producedDrugs: $ObjectMetadata.Link<ManufacturerEntity, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AtcCode'
       */
      atcCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DosageForm'
       */
      dosageForm: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DrugName'
       */
      drugName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Manufacturer'
       */
      manufacturer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NdcCode'
       */
      ndcCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Strength'
       */
      strength: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DrugRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DrugRecord = {
  type: 'object',
  apiName: 'DrugRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DrugRecord',
  },
} satisfies DrugRecord & { internalDoNotUseMetadata: { rid: string } } as DrugRecord;
