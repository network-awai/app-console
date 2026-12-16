<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-console — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-console-v1`
- **Display Name**: Console Severity Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appConsoleSeverityToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appConsoleSeverityToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LogEntry` (PK: `entryId`) — A single log line emitted by a provider, identified by the composite key [timestamp, seq] to preserve colliding timestamps as distinct rows.
- `SeverityLevel` (PK: `levelId`) — A named severity level with a numeric rank. Severity is ranked, not spelled alphabetically; every level carries a numeric :severity.
- `SeverityFilter` (PK: `filterId`) — A filter configuration that selects log entries at or above a given severity rank, excluding unknown levels rather than coercing them.
- `LogProvider` (PK: `providerId`) — An external source that supplies log entries to the console. The provider function is host-supplied; nothing in this repository performs the effect.
- `ConsolePage` (PK: `pageId`) — A rendered console view that displays filtered log entries from one or more providers.
- `SeverityParityCheck` (PK: `checkId`) — A validation run that verifies severity ranking consistency between the Clojure model and the WASM-compiled console_severity module.
