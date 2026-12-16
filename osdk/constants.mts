export const REPO_FULL_NAME = "network-awai/app-console" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-console-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appconsoleseverity" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppConsole" as const;
export const ONTOLOGY_DISPLAY_NAME = "Console Severity Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the app-console severity-ranked log pipeline, where severity is numeric rather than alphabetical, unknown levels rank -1, and colliding timestamps remain distinct entries." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appConsoleSeverityToRepositoryAnchor",
    "fromObject": "LogEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appConsoleSeverityToCanonicalParent",
    "fromObject": "LogEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-console-severity-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LogEntry": "entryId",
  "SeverityLevel": "levelId",
  "SeverityFilter": "filterId",
  "LogProvider": "providerId",
  "ConsolePage": "pageId",
  "SeverityParityCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "apply-severity-filter": {
    "objectType": "SeverityFilter",
    "primaryKey": "filterId"
  },
  "refresh-log-entries": {
    "objectType": "LogEntry",
    "primaryKey": "entryId"
  },
  "register-unknown-level": {
    "objectType": "SeverityLevel",
    "primaryKey": "levelId"
  },
  "render-console-page": {
    "objectType": "ConsolePage",
    "primaryKey": "pageId"
  },
  "run-severity-parity": {
    "objectType": "SeverityParityCheck",
    "primaryKey": "checkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
