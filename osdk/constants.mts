export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-cod" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.drcmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Cod" as const;
export const ONTOLOGY_DISPLAY_NAME = "DRC Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Democratic Republic of the Congo (ISO 3166-1 alpha-3: COD) public-procurement market-entry compliance service, modelling ARMP (Autorité de Régulation des Marchés Publics, Loi n°10/010" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/drc-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementEntity": "entityId",
  "GovernorCheck": "checkId",
  "ProcurementPhase": "phaseId",
  "AuditLedgerEntry": "ledgerEntryId",
  "RegulatoryStatute": "statuteId",
  "MarketEntryRegistry": "registryId"
} as const;
export const ACTION_BINDINGS = {
  "register-procurement-entity": {
    "objectType": "ProcurementEntity",
    "primaryKey": "entityId"
  },
  "execute-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "checkId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "sync-market-entry-registry": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
