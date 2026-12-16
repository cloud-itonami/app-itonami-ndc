import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDrugRecord = defineObject({
  apiName: "DrugRecord",
  displayName: "Drug Record",
  pluralDisplayName: "Drug Records",
  description: "A registered pharmaceutical product entry keyed by NDC (primary) or ATC (secondary index).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ndcCode: str(),
    atcCode: str(),
    drugName: str(),
    dosageFormCode: str(),
    strengthValue: dbl(),
    strengthUnit: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturerEntity = defineObject({
  apiName: "ManufacturerEntity",
  displayName: "Manufacturer Entity",
  pluralDisplayName: "Manufacturer Entitys",
  description: "A pharmaceutical manufacturer or distributor registered in the drug-code registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manufacturerCode: str(),
    organizationName: str(),
    countryCode: str(),
    contactAddress: str(),
    isActive: bool(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDosageFormCatalog = defineObject({
  apiName: "DosageFormCatalog",
  displayName: "Dosage Form Catalog",
  pluralDisplayName: "Dosage Form Catalogs",
  description: "Reference catalog entry for a pharmaceutical dosage form (tablet, capsule, solution, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formCode: str(),
    formLabel: str(),
    routeOfAdministration: str(),
    isActive: bool(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAtcClassification = defineObject({
  apiName: "AtcClassification",
  displayName: "ATC Classification",
  pluralDisplayName: "ATC Classifications",
  description: "WHO Anatomical Therapeutic Chemical classification node used to categorize drug records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    atcCode: str(),
    atcLevel: int(),
    therapeuticCategory: str(),
    parentAtcCode: str(),
    isActive: bool(),
    lastRefreshedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLookupSession = defineObject({
  apiName: "LookupSession",
  displayName: "Lookup Session",
  pluralDisplayName: "Lookup Sessions",
  description: "An ephemeral session tracking a drug-code lookup request by NDC or ATC.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryCode: str(),
    queryType: str(),
    resultCount: int(),
    cursorValue: str(),
    sessionTimestamp: ts(),
    completedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryIndexEntry = defineObject({
  apiName: "RegistryIndexEntry",
  displayName: "Registry Index Entry",
  pluralDisplayName: "Registry Index Entrys",
  description: "A secondary index entry mapping a code (NDC or ATC) to a drug record for fast retrieval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indexKey: str(),
    indexType: str(),
    drugRecordId: str(),
    isActive: bool(),
    buildTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManufacturedBy = defineLink({
  apiName: "manufacturedBy",
  one: {
    object: objDrugRecord,
    metadata: {
      apiName: "manufacturedProducts",
      displayName: "manufacturedProducts",
      pluralDisplayName: "manufacturedProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturerEntity,
    metadata: {
      apiName: "manufacturingEntity",
      displayName: "manufacturingEntity",
      pluralDisplayName: "manufacturingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiedByAtc = defineLink({
  apiName: "classifiedByAtc",
  one: {
    object: objDrugRecord,
    metadata: {
      apiName: "classifiedDrugs",
      displayName: "classifiedDrugs",
      pluralDisplayName: "classifiedDrugs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAtcClassification,
    metadata: {
      apiName: "atcClassification",
      displayName: "atcClassification",
      pluralDisplayName: "atcClassification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasDosageForm = defineLink({
  apiName: "hasDosageForm",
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
      apiName: "dosageFormCatalog",
      displayName: "dosageFormCatalog",
      pluralDisplayName: "dosageFormCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndexedToRecord = defineLink({
  apiName: "indexedToRecord",
  one: {
    object: objRegistryIndexEntry,
    metadata: {
      apiName: "indexedRecords",
      displayName: "indexedRecords",
      pluralDisplayName: "indexedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugRecord,
    metadata: {
      apiName: "registryIndexEntry",
      displayName: "registryIndexEntry",
      pluralDisplayName: "registryIndexEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQueriedRecord = defineLink({
  apiName: "queriedRecord",
  one: {
    object: objLookupSession,
    metadata: {
      apiName: "lookupResults",
      displayName: "lookupResults",
      pluralDisplayName: "lookupResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugRecord,
    metadata: {
      apiName: "lookupSession",
      displayName: "lookupSession",
      pluralDisplayName: "lookupSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ndcDrugCodeRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ndcDrugCodeRegistryGovernedRecords",
      displayName: "ndcDrugCodeRegistryGovernedRecords",
      pluralDisplayName: "ndcDrugCodeRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ndcDrugCodeRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ndcDrugCodeRegistryDomainItems",
      displayName: "ndcDrugCodeRegistryDomainItems",
      pluralDisplayName: "ndcDrugCodeRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDrugRecord = defineCreateObjectAction({
  objectType: objDrugRecord,
  apiName: "register-drug-record",
  displayName: "Register Drug Record",
  description: "Register a new pharmaceutical product in the drug-code registry with NDC (primary) or ATC (secondary) as the key.",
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

export const actionDeactivateDrugRecord = defineCreateObjectAction({
  objectType: objDrugRecord,
  apiName: "deactivate-drug-record",
  displayName: "Deactivate Drug Record",
  description: "Mark a drug record as inactive, removing it from active lookup results while preserving audit history.",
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

export const actionRefreshAtcClassification = defineCreateObjectAction({
  objectType: objAtcClassification,
  apiName: "refresh-atc-classification",
  displayName: "Refresh ATC Classification",
  description: "Re-synchronize an ATC classification node against the WHO ATC source to capture any hierarchy or label changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    atcCode: reqStr(),
    atcLevel: reqInt(),
    therapeuticCategory: reqStr(),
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
  description: "Update the contact address, country code, or active status of a registered manufacturer entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manufacturerCode: reqStr(),
    organizationName: reqStr(),
    countryCode: reqStr(),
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
  description: "Rebuild the secondary index entries (NDC and ATC) to ensure consistency with current drug records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indexKey: reqStr(),
    indexType: reqStr(),
    drugRecordId: reqStr(),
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
  description: "Initiate a drug-code lookup session by NDC or ATC, attempting NDC first then falling back to ATC.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryCode: reqStr(),
    queryType: reqStr(),
    resultCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
