export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-phl" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.phlmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Phl" as const;
export const ONTOLOGY_DISPLAY_NAME = "Philippines Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the public-sector market-entry, statute, and regional-culture catalogs for the Philippines (ISO3166 PHL), tracking supplier registration, compliance phases, statutory obligations, and national" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/phl-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupplierRegistration": "entityId",
  "CompliancePhase": "entityId",
  "StatutoryObligation": "entityId",
  "RegionalCultureEntry": "entityId",
  "GovernanceRecord": "entityId",
  "MarketEntryOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-supplier-entry": {
    "objectType": "SupplierRegistration",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceRecord",
    "primaryKey": "entityId"
  },
  "verify-statutory-obligation": {
    "objectType": "StatutoryObligation",
    "primaryKey": "entityId"
  },
  "simulate-market-entry-operation": {
    "objectType": "MarketEntryOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
