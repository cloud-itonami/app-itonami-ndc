import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ndc under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDrugRecord = defineObject({
  apiName: "DrugRecord",
  displayName: "Drug Record",
  pluralDisplayName: "Drug Records",
  description: "A registered pharmaceutical product entry in the NDC registry, identified by NDC code (primary) or ATC code (secondary). Each drug may appear as two rkey entries when both codes ar",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ndcCode: str(),
    atcCode: str(),
    drugName: str(),
    dosageForm: str(),
    manufacturer: str(),
    strength: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDosageFormCatalog = defineObject({
  apiName: "DosageFormCatalog",
  displayName: "Dosage Form Catalog",
  pluralDisplayName: "Dosage Form Catalogs",
  description: "A catalog entry representing a distinct dosage form used across the drug registry, enabling filtering and grouping of drug records by physical form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    formDescription: str(),
    drugCount: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturerEntity = defineObject({
  apiName: "ManufacturerEntity",
  displayName: "Manufacturer Entity",
  pluralDisplayName: "Manufacturer Entitys",
  description: "A pharmaceutical manufacturer or distributor registered in the NDC system, producing one or more drug records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manufacturerName: str(),
    countryCode: str(),
    ndcLabelerCode: str(),
    totalProducts: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAtcClassification = defineObject({
  apiName: "AtcClassification",
  displayName: "ATC Classification",
  pluralDisplayName: "ATC Classifications",
  description: "A WHO Anatomical Therapeutic Chemical classification node representing a level in the ATC hierarchy (chemical, therapeutic, or pharmacological subgroup).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    atcLevel: int(),
    atcCode: str(),
    classificationName: str(),
    parentCode: str(),
    drugCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryIndexEntry = defineObject({
  apiName: "RegistryIndexEntry",
  displayName: "Registry Index Entry",
  pluralDisplayName: "Registry Index Entrys",
  description: "A secondary index entry written to the AT Protocol PDS to enable O(1) lookup by ATC code, created alongside the primary NDC-indexed record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indexKey: str(),
    targetRkey: str(),
    indexedAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLookupSession = defineObject({
  apiName: "LookupSession",
  displayName: "Lookup Session",
  pluralDisplayName: "Lookup Sessions",
  description: "A record of a code lookup operation against the NDC registry, tracking the resolution path (NDC-first then ATC fallback) and result status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryCode: str(),
    queryType: str(),
    resolutionPath: str(),
    resultFound: bool(),
    matchedEntityId: str(),
    queriedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDrugRecordHasDosageForm = defineLink({
  apiName: "drugRecordHasDosageForm",
  one: {
    object: objDrugRecord,
    metadata: {
      apiName: "dosageForms",
      displayName: "dosageForms",
      pluralDisplayName: "dosageForms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDosageFormCatalog,
    metadata: {
      apiName: "drugRecords",
      displayName: "drugRecords",
      pluralDisplayName: "drugRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrugRecordProducedBy = defineLink({
  apiName: "drugRecordProducedBy",
  one: {
    object: objDrugRecord,
    metadata: {
      apiName: "producedDrugs",
      displayName: "producedDrugs",
      pluralDisplayName: "producedDrugs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturerEntity,
    metadata: {
      apiName: "manufacturer",
      displayName: "manufacturer",
      pluralDisplayName: "manufacturer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrugRecordClassifiedBy = defineLink({
  apiName: "drugRecordClassifiedBy",
  one: {
    object: objDrugRecord,
    metadata: {
      apiName: "classifications",
      displayName: "classifications",
      pluralDisplayName: "classifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAtcClassification,
    metadata: {
      apiName: "classifiedDrugs",
      displayName: "classifiedDrugs",
      pluralDisplayName: "classifiedDrugs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDrugRecordIndexedBy = defineLink({
  apiName: "drugRecordIndexedBy",
  one: {
    object: objDrugRecord,
    metadata: {
      apiName: "indexEntries",
      displayName: "indexEntries",
      pluralDisplayName: "indexEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryIndexEntry,
    metadata: {
      apiName: "indexedRecord",
      displayName: "indexedRecord",
      pluralDisplayName: "indexedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLookupSessionResolvedTo = defineLink({
  apiName: "lookupSessionResolvedTo",
  one: {
    object: objLookupSession,
    metadata: {
      apiName: "resolvedRecords",
      displayName: "resolvedRecords",
      pluralDisplayName: "resolvedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugRecord,
    metadata: {
      apiName: "lookupSessions",
      displayName: "lookupSessions",
      pluralDisplayName: "lookupSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDrugRecord = defineCreateObjectAction({
  objectType: objDrugRecord,
  apiName: "register-drug-record",
  displayName: "Register Drug Record",
  description: "Registers a new pharmaceutical product in the NDC registry with NDC code (primary key) and optional ATC code. When both codes are provided, creates dual rkey entries for O(1) looku",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ndcCode: reqStr(),
    atcCode: reqStr(),
    drugName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLookupByCode = defineCreateObjectAction({
  objectType: objLookupSession,
  apiName: "lookup-by-code",
  displayName: "Lookup by Code",
  description: "Performs a code lookup against the registry, attempting NDC resolution first and falling back to ATC if no NDC match is found. Creates a LookupSession record tracking the resolutio",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryCode: reqStr(),
    queryType: reqStr(),
    resolutionPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateManufacturerInfo = defineCreateObjectAction({
  objectType: objManufacturerEntity,
  apiName: "update-manufacturer-info",
  displayName: "Update Manufacturer Info",
  description: "Updates manufacturer details including name, country code, and NDC labeler code. Recalculates total product count across associated drug records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manufacturerName: reqStr(),
    countryCode: reqStr(),
    ndcLabelerCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshAtcClassification = defineCreateObjectAction({
  objectType: objAtcClassification,
  apiName: "refresh-atc-classification",
  displayName: "Refresh ATC Classification",
  description: "Syncs the ATC classification hierarchy from WHO source data, updating drug counts and validating parent-child relationships across all levels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    atcLevel: reqInt(),
    atcCode: reqStr(),
    classificationName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateDrugRecord = defineCreateObjectAction({
  objectType: objDrugRecord,
  apiName: "deactivate-drug-record",
  displayName: "Deactivate Drug Record",
  description: "Marks a drug record as inactive in the registry without deleting it, preserving historical lookup capability while preventing new registrations against the same code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ndcCode: reqStr(),
    atcCode: reqStr(),
    drugName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildRegistryIndex = defineCreateObjectAction({
  objectType: objRegistryIndexEntry,
  apiName: "rebuild-registry-index",
  displayName: "Rebuild Registry Index",
  description: "Rebuilds all secondary ATC index entries from current drug records, ensuring O(1) lookup consistency and detecting orphaned or stale index entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indexKey: reqStr(),
    targetRkey: reqStr(),
    indexedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
