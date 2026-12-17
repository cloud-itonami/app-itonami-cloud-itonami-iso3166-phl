import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSupplierRegistration = defineObject({
  apiName: "SupplierRegistration",
  displayName: "Supplier Registration",
  pluralDisplayName: "Supplier Registrations",
  description: "A registered public-sector supplier entity in the Philippines market-entry pipeline, tracked through compliance phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    iso3166Code: str(),
    registrationDate: ts(),
    complianceStatus: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow, governed by the compliance governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal or regulatory obligation derived from Philippine statute catalogs, linked to supplier compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    obligationDescription: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    severity: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureEntry = defineObject({
  apiName: "RegionalCultureEntry",
  displayName: "Regional Culture Entry",
  pluralDisplayName: "Regional Culture Entrys",
  description: "A catalog entry for Philippine national dishes, protected products, beverages, crafts, festivals, or heritage sites.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    category: str(),
    itemName: str(),
    regionCode: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    hasSpecBasis: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "An audit-ledger entry recording governance decisions, approvals, or interventions by the market-entry compliance governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    decisionRationale: str(),
    decidedAt: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryOperation = defineObject({
  apiName: "MarketEntryOperation",
  displayName: "Market-Entry Operation",
  pluralDisplayName: "Market-Entry Operations",
  description: "A discrete operational action or transaction within the market-entry compliance pipeline, tracked for audit and reproducibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    initiatedAt: ts(),
    completedAt: ts(),
    successScore: dbl(),
    isSimulated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSupplierHasCompliancePhase = defineLink({
  apiName: "supplierHasCompliancePhase",
  one: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "supplierRegistration",
      displayName: "supplierRegistration",
      pluralDisplayName: "supplierRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompliancePhaseCarriesObligation = defineLink({
  apiName: "compliancePhaseCarriesObligation",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "statutoryObligations",
      displayName: "statutoryObligations",
      pluralDisplayName: "statutoryObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "compliancePhase",
      displayName: "compliancePhase",
      pluralDisplayName: "compliancePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceRecordDecidesOnSupplier = defineLink({
  apiName: "governanceRecordDecidesOnSupplier",
  one: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governedSuppliers",
      displayName: "governedSuppliers",
      pluralDisplayName: "governedSuppliers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "governanceRecord",
      displayName: "governanceRecord",
      pluralDisplayName: "governanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryOperationTouchesSupplier = defineLink({
  apiName: "marketEntryOperationTouchesSupplier",
  one: {
    object: objMarketEntryOperation,
    metadata: {
      apiName: "affectedSuppliers",
      displayName: "affectedSuppliers",
      pluralDisplayName: "affectedSuppliers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplierRegistration,
    metadata: {
      apiName: "marketEntryOperation",
      displayName: "marketEntryOperation",
      pluralDisplayName: "marketEntryOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatutoryObligationCitesCultureEntry = defineLink({
  apiName: "statutoryObligationCitesCultureEntry",
  one: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "referencedCultureEntries",
      displayName: "referencedCultureEntries",
      pluralDisplayName: "referencedCultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalCultureEntry,
    metadata: {
      apiName: "statutoryObligation",
      displayName: "statutoryObligation",
      pluralDisplayName: "statutoryObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSupplierEntry = defineCreateObjectAction({
  objectType: objSupplierRegistration,
  apiName: "register-supplier-entry",
  displayName: "Register Supplier Entry",
  description: "Creates a new supplier registration record in the market-entry pipeline with initial compliance status set to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    iso3166Code: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Marks the current compliance phase as completed and triggers evaluation of the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Logs a governance decision (approve, reject, escalate, or flag) against a supplier registration with rationale and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    decisionRationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatutoryObligation = defineCreateObjectAction({
  objectType: objStatutoryObligation,
  apiName: "verify-statutory-obligation",
  displayName: "Verify Statutory Obligation",
  description: "Confirms that a statutory obligation has been verified against its cited source URL and updates the retrievedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteCode: reqStr(),
    obligationDescription: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSimulateMarketEntryOperation = defineCreateObjectAction({
  objectType: objMarketEntryOperation,
  apiName: "simulate-market-entry-operation",
  displayName: "Simulate Market-Entry Operation",
  description: "Runs a market-entry operation in simulation mode to evaluate outcomes without committing to the production store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    initiatedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
