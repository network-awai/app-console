export const REPO_FULL_NAME = "network-awai/app-console" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-console-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appconsoleseverity" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppConsole" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Console Severity Ontology" as const;
export const ONTOLOGY_SUMMARY = "Read-only ontology for the mokuroku-based app-console, modelling ranked log severity levels, log entries, severity filters, and the host-supplied log provider." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-console-severity-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeverityLevel": "levelId",
  "LogEntry": "entryId",
  "SeverityFilter": "filterId",
  "LogProvider": "providerId",
  "ConsolePage": "pageId",
  "SeverityParityCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "refresh-log-entries": {
    "objectType": "LogEntry",
    "primaryKey": "entryId"
  },
  "apply-severity-filter": {
    "objectType": "SeverityFilter",
    "primaryKey": "filterId"
  },
  "register-unknown-level": {
    "objectType": "SeverityLevel",
    "primaryKey": "levelId"
  },
  "run-severity-parity": {
    "objectType": "SeverityParityCheck",
    "primaryKey": "checkId"
  },
  "render-console-page": {
    "objectType": "ConsolePage",
    "primaryKey": "pageId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
