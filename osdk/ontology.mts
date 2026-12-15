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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cod under ADR-2608130100 and ADR-0093.",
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

export const objProcurementEntity = defineObject({
  apiName: "ProcurementEntity",
  displayName: "Procurement Entity",
  pluralDisplayName: "Procurement Entitys",
  description: "A registered economic operator (supplier, contractor, or consortium) seeking entry into DRC public procurement under Loi n°10/010 Art. 37.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    nifTaxId: str(),
    registrationDate: ts(),
    isConsortium: bool(),
    preferenceTierScore: dbl(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "A single jurisdiction-specific compliance check executed by the market-entry compliance governor (seven distinct checks in total).",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkType: str(),
    passed: bool(),
    executedAt: ts(),
    severity: str(),
    jurisdictionCode: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A phase in the public-procurement lifecycle as defined by the langgraph-clj StateGraph (registration, qualification, evaluation, award, contract-execution).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isActive: bool(),
    sequenceOrder: int(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger capturing state transitions, governor verdicts, and LLM advisor recommendations.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    recordedAt: ts(),
    dagCborHash: str(),
    isImmutable: bool(),
    sourceActor: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryStatute = defineObject({
  apiName: "RegulatoryStatute",
  displayName: "Regulatory Statute",
  pluralDisplayName: "Regulatory Statutes",
  description: "A DRC-specific regulatory instrument (law, decree, or regulation) cited in compliance checks, scoped exclusively to COD jurisdiction.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteCitation: str(),
    articleNumber: str(),
    effectiveDate: ts(),
    isBinding: bool(),
    jurisdictionCode: str(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryRegistry = defineObject({
  apiName: "MarketEntryRegistry",
  displayName: "Market-Entry Registry",
  pluralDisplayName: "Market-Entry Registrys",
  description: "The authoritative registry of all procurement entities and their current compliance status, maintained by the ARMP-aligned service.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    totalEntities: int(),
    lastSyncedAt: ts(),
    isOperational: bool(),
    storeBackend: str(),
    registryVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityGovernorChecks = defineLink({
  apiName: "entityGovernorChecks",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityProcurementPhases = defineLink({
  apiName: "entityProcurementPhases",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "procurementPhases",
      displayName: "procurementPhases",
      pluralDisplayName: "procurementPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "subjectEntity",
      displayName: "subjectEntity",
      pluralDisplayName: "subjectEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorCheckStatutes = defineLink({
  apiName: "governorCheckStatutes",
  one: {
    object: objGovernorCheck,
    metadata: {
      apiName: "citedStatutes",
      displayName: "citedStatutes",
      pluralDisplayName: "citedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryStatute,
    metadata: {
      apiName: "enforcingCheck",
      displayName: "enforcingCheck",
      pluralDisplayName: "enforcingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkPhaseAuditEntries = defineLink({
  apiName: "phaseAuditEntries",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourcePhase",
      displayName: "sourcePhase",
      pluralDisplayName: "sourcePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkRegistryEntities = defineLink({
  apiName: "registryEntities",
  one: {
    object: objMarketEntryRegistry,
    metadata: {
      apiName: "registeredEntities",
      displayName: "registeredEntities",
      pluralDisplayName: "registeredEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEntity,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const actionRegisterProcurementEntity = defineCreateObjectAction({
  objectType: objProcurementEntity,
  apiName: "register-procurement-entity",
  displayName: "Register Procurement Entity",
  description: "Registers a new economic operator in the DRC market-entry registry, triggering initial governor checks and NIF/DGI tax-id validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    nifTaxId: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "execute-governor-check",
  displayName: "Execute Governor Check",
  description: "Runs a single jurisdiction-specific compliance check (e.g., Loi n°10/010 Art. 37 preference-tier recompute) against a procurement entity.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkType: reqStr(),
    passed: reqBool(),
    executedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions a procurement entity to the next phase in the langgraph-clj StateGraph lifecycle.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, hash-verified entry to the append-only audit ledger recording a state transition or governor verdict.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    recordedAt: reqTs(),
    dagCborHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncMarketEntryRegistry = defineCreateObjectAction({
  objectType: objMarketEntryRegistry,
  apiName: "sync-market-entry-registry",
  displayName: "Sync Market-Entry Registry",
  description: "Synchronizes the registry state with the underlying MemStore or DatomicStore backend.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    totalEntities: reqInt(),
    lastSyncedAt: reqTs(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
