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
  description: "Common governed interface for network-awai/app-console under ADR-2608130100 and ADR-0093.",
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

export const objSeverityLevel = defineObject({
  apiName: "SeverityLevel",
  displayName: "Severity Level",
  pluralDisplayName: "Severity Levels",
  description: "A named severity rank (e.g. :error, :warn, :info) with a numeric ordinal. Unknown levels rank -1 and are excluded from filters.",
  primaryKeyPropertyApiName: "levelId",
  titlePropertyApiName: "levelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    levelId: str(),
    levelName: str(),
    severityRank: int(),
    isKnown: bool(),
    entryId: str(),
    filterId: str(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogEntry = defineObject({
  apiName: "LogEntry",
  displayName: "Log Entry",
  pluralDisplayName: "Log Entrys",
  description: "A single log line emitted by a provider. Colliding timestamps are kept as separate entries via [timestamp seq] identity.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    timestamp: ts(),
    sequenceNumber: int(),
    message: str(),
    sourceRef: str(),
    providerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeverityFilter = defineObject({
  apiName: "SeverityFilter",
  displayName: "Severity Filter",
  pluralDisplayName: "Severity Filters",
  description: "A named filter predicate over severity ranks, used to query 'warn and worse' or similar thresholds.",
  primaryKeyPropertyApiName: "filterId",
  titlePropertyApiName: "filterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filterId: str(),
    filterName: str(),
    minSeverityRank: int(),
    isActive: bool(),
    pageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogProvider = defineObject({
  apiName: "LogProvider",
  displayName: "Log Provider",
  pluralDisplayName: "Log Providers",
  description: "The host-supplied function that provides log/read capability. Read-only by construction; no writes originate here.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    capability: str(),
    isHostSupplied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsolePage = defineObject({
  apiName: "ConsolePage",
  displayName: "Console Page",
  pluralDisplayName: "Console Pages",
  description: "A rendered page in the app-console UI that displays log entries filtered by severity.",
  primaryKeyPropertyApiName: "pageId",
  titlePropertyApiName: "pageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageId: str(),
    pageName: str(),
    routePath: str(),
    lastRenderedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeverityParityCheck = defineObject({
  apiName: "SeverityParityCheck",
  displayName: "Severity Parity Check",
  pluralDisplayName: "Severity Parity Checks",
  description: "A test assertion verifying that severity ranking is consistent across model and WASM compilation targets.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    passed: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntryHasSeverity = defineLink({
  apiName: "entryHasSeverity",
  one: {
    object: objLogEntry,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverityLevel,
    metadata: {
      apiName: "severityLevel",
      displayName: "severityLevel",
      pluralDisplayName: "severityLevel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkPageUsesFilter = defineLink({
  apiName: "pageUsesFilter",
  one: {
    object: objConsolePage,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverityFilter,
    metadata: {
      apiName: "severityFilter",
      displayName: "severityFilter",
      pluralDisplayName: "severityFilter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pageId",
});

export const linkProviderEmitsEntries = defineLink({
  apiName: "providerEmitsEntries",
  one: {
    object: objLogProvider,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogEntry,
    metadata: {
      apiName: "logProvider",
      displayName: "logProvider",
      pluralDisplayName: "logProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerId",
});

export const linkFilterAppliesToLevel = defineLink({
  apiName: "filterAppliesToLevel",
  one: {
    object: objSeverityFilter,
    metadata: {
      apiName: "levels",
      displayName: "levels",
      pluralDisplayName: "levels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverityLevel,
    metadata: {
      apiName: "severityLevelRef4",
      displayName: "severityLevelRef4",
      pluralDisplayName: "severityLevelRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "filterId",
});

export const linkCheckValidatesParity = defineLink({
  apiName: "checkValidatesParity",
  one: {
    object: objSeverityParityCheck,
    metadata: {
      apiName: "levels",
      displayName: "levels",
      pluralDisplayName: "levels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverityLevel,
    metadata: {
      apiName: "severityLevelRef5",
      displayName: "severityLevelRef5",
      pluralDisplayName: "severityLevelRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const actionRefreshLogEntries = defineCreateObjectAction({
  objectType: objLogEntry,
  apiName: "refresh-log-entries",
  displayName: "Refresh Log Entries",
  description: "Re-invokes the host-supplied log/read provider to fetch the latest batch of log entries.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    timestamp: reqTs(),
    sequenceNumber: reqInt(),
    message: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplySeverityFilter = defineCreateObjectAction({
  objectType: objSeverityFilter,
  apiName: "apply-severity-filter",
  displayName: "Apply Severity Filter",
  description: "Activates a severity filter on the current console view, restricting visible entries to those meeting the rank threshold.",
  status: "active",
  parameterConfiguration: {
    filterId: reqStr(),
    filterName: reqStr(),
    minSeverityRank: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterUnknownLevel = defineCreateObjectAction({
  objectType: objSeverityLevel,
  apiName: "register-unknown-level",
  displayName: "Register Unknown Level",
  description: "Records a previously unknown severity level with rank -1, preserving it without coercion to :info.",
  status: "active",
  parameterConfiguration: {
    levelId: reqStr(),
    levelName: reqStr(),
    severityRank: reqInt(),
    isKnown: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSeverityParity = defineCreateObjectAction({
  objectType: objSeverityParityCheck,
  apiName: "run-severity-parity",
  displayName: "Run Severity Parity Check",
  description: "Executes the severity parity test suite to verify ranking consistency between model and WASM targets.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderConsolePage = defineCreateObjectAction({
  objectType: objConsolePage,
  apiName: "render-console-page",
  displayName: "Render Console Page",
  description: "Triggers a re-render of the console page using the currently active severity filter and latest log entries.",
  status: "active",
  parameterConfiguration: {
    pageId: reqStr(),
    pageName: reqStr(),
    routePath: reqStr(),
    lastRenderedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
