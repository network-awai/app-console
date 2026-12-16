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

export const objLogEntry = defineObject({
  apiName: "LogEntry",
  displayName: "Log Entry",
  pluralDisplayName: "Log Entrys",
  description: "A single log line emitted by a provider, identified by the composite key [timestamp, seq] to preserve colliding timestamps as distinct rows.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    timestamp: ts(),
    sequenceNumber: int(),
    message: str(),
    severityRank: int(),
    isFilteredOut: bool(),
    providerId: str(),
    filterId: str(),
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

export const objSeverityLevel = defineObject({
  apiName: "SeverityLevel",
  displayName: "Severity Level",
  pluralDisplayName: "Severity Levels",
  description: "A named severity level with a numeric rank. Severity is ranked, not spelled alphabetically; every level carries a numeric :severity.",
  primaryKeyPropertyApiName: "levelId",
  titlePropertyApiName: "levelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    levelId: str(),
    levelName: str(),
    numericRank: int(),
    isKnown: bool(),
    entryId: str(),
    checkId: str(),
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

export const objSeverityFilter = defineObject({
  apiName: "SeverityFilter",
  displayName: "Severity Filter",
  pluralDisplayName: "Severity Filters",
  description: "A filter configuration that selects log entries at or above a given severity rank, excluding unknown levels rather than coercing them.",
  primaryKeyPropertyApiName: "filterId",
  titlePropertyApiName: "filterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filterId: str(),
    minRank: int(),
    includeUnknown: bool(),
    isActive: bool(),
    pageId: str(),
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

export const objLogProvider = defineObject({
  apiName: "LogProvider",
  displayName: "Log Provider",
  pluralDisplayName: "Log Providers",
  description: "An external source that supplies log entries to the console. The provider function is host-supplied; nothing in this repository performs the effect.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    isActive: bool(),
    lastRefresh: ts(),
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

export const objConsolePage = defineObject({
  apiName: "ConsolePage",
  displayName: "Console Page",
  pluralDisplayName: "Console Pages",
  description: "A rendered console view that displays filtered log entries from one or more providers.",
  primaryKeyPropertyApiName: "pageId",
  titlePropertyApiName: "pageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageId: str(),
    title: str(),
    renderCount: int(),
    lastRendered: ts(),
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

export const objSeverityParityCheck = defineObject({
  apiName: "SeverityParityCheck",
  displayName: "Severity Parity Check",
  pluralDisplayName: "Severity Parity Checks",
  description: "A validation run that verifies severity ranking consistency between the Clojure model and the WASM-compiled console_severity module.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    passed: bool(),
    mismatchCount: int(),
    runTimestamp: ts(),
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

export const linkProviderEmitsEntries = defineLink({
  apiName: "providerEmitsEntries",
  one: {
    object: objLogProvider,
    metadata: {
      apiName: "emittedEntries",
      displayName: "emittedEntries",
      pluralDisplayName: "emittedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogEntry,
    metadata: {
      apiName: "sourceProvider",
      displayName: "sourceProvider",
      pluralDisplayName: "sourceProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerId",
});

export const linkEntryCarriesLevel = defineLink({
  apiName: "entryCarriesLevel",
  one: {
    object: objLogEntry,
    metadata: {
      apiName: "carriedLevel",
      displayName: "carriedLevel",
      pluralDisplayName: "carriedLevel",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverityLevel,
    metadata: {
      apiName: "referencingEntries",
      displayName: "referencingEntries",
      pluralDisplayName: "referencingEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkPageAppliesFilter = defineLink({
  apiName: "pageAppliesFilter",
  one: {
    object: objConsolePage,
    metadata: {
      apiName: "appliedFilter",
      displayName: "appliedFilter",
      pluralDisplayName: "appliedFilter",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverityFilter,
    metadata: {
      apiName: "filteringPages",
      displayName: "filteringPages",
      pluralDisplayName: "filteringPages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pageId",
});

export const linkFilterExcludesEntries = defineLink({
  apiName: "filterExcludesEntries",
  one: {
    object: objSeverityFilter,
    metadata: {
      apiName: "excludedEntries",
      displayName: "excludedEntries",
      pluralDisplayName: "excludedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogEntry,
    metadata: {
      apiName: "filteringFilter",
      displayName: "filteringFilter",
      pluralDisplayName: "filteringFilter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "filterId",
});

export const linkCheckValidatesLevel = defineLink({
  apiName: "checkValidatesLevel",
  one: {
    object: objSeverityParityCheck,
    metadata: {
      apiName: "validatedLevels",
      displayName: "validatedLevels",
      pluralDisplayName: "validatedLevels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeverityLevel,
    metadata: {
      apiName: "validatingChecks",
      displayName: "validatingChecks",
      pluralDisplayName: "validatingChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appConsoleSeverityToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appConsoleSeverityGovernedRecords",
      displayName: "appConsoleSeverityGovernedRecords",
      pluralDisplayName: "appConsoleSeverityGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogEntry,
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
  apiName: "appConsoleSeverityToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appConsoleSeverityDomainItems",
      displayName: "appConsoleSeverityDomainItems",
      pluralDisplayName: "appConsoleSeverityDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApplySeverityFilter = defineCreateObjectAction({
  objectType: objSeverityFilter,
  apiName: "apply-severity-filter",
  displayName: "Apply Severity Filter",
  description: "Activate or deactivate a severity filter, re-evaluating which log entries are visible on the console page.",
  status: "active",
  parameterConfiguration: {
    filterId: reqStr(),
    minRank: reqInt(),
    includeUnknown: reqBool(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshLogEntries = defineCreateObjectAction({
  objectType: objLogEntry,
  apiName: "refresh-log-entries",
  displayName: "Refresh Log Entries",
  description: "Pull new log entries from the active provider, preserving colliding timestamps as distinct entries via the [timestamp, seq] composite key.",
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

export const actionRegisterUnknownLevel = defineCreateObjectAction({
  objectType: objSeverityLevel,
  apiName: "register-unknown-level",
  displayName: "Register Unknown Level",
  description: "Register a previously unrecognized severity level, assigning it rank -1 and marking it as unknown rather than coercing it to :info.",
  status: "active",
  parameterConfiguration: {
    levelId: reqStr(),
    levelName: reqStr(),
    numericRank: reqInt(),
    isKnown: reqBool(),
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
  description: "Trigger a render of the console page, displaying log entries that pass the active severity filter.",
  status: "active",
  parameterConfiguration: {
    pageId: reqStr(),
    title: reqStr(),
    renderCount: reqInt(),
    lastRendered: reqTs(),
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
  displayName: "Run Severity Parity",
  description: "Execute a parity check comparing severity rankings between the Clojure model and the WASM-compiled console_severity module.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    passed: reqBool(),
    mismatchCount: reqInt(),
    runTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
