export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ndc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ndc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ndcdrugcoderegister" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNdc" as const;
export const ONTOLOGY_DISPLAY_NAME = "NDC Drug Code Register" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the National Drug Code (FDA NDC) and WHO ATC classification registry, covering drug registration, code lookup, and dosage-form cataloging as governed artifacts on the AT Protocol PDS." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ndc-drug-code-register-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DrugRecord": "entityId",
  "DosageFormCatalog": "entityId",
  "ManufacturerEntity": "entityId",
  "AtcClassification": "entityId",
  "RegistryIndexEntry": "entityId",
  "LookupSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-drug-record": {
    "objectType": "DrugRecord",
    "primaryKey": "entityId"
  },
  "lookup-by-code": {
    "objectType": "LookupSession",
    "primaryKey": "entityId"
  },
  "update-manufacturer-info": {
    "objectType": "ManufacturerEntity",
    "primaryKey": "entityId"
  },
  "refresh-atc-classification": {
    "objectType": "AtcClassification",
    "primaryKey": "entityId"
  },
  "deactivate-drug-record": {
    "objectType": "DrugRecord",
    "primaryKey": "entityId"
  },
  "rebuild-registry-index": {
    "objectType": "RegistryIndexEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
