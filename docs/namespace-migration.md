# Universal Monitoring Design System Kit — namespace migration

The canonical namespace is UMDS, effective in this release candidate. The full documentation name is Universal Monitoring Design System Kit; the repository is eznzz/UMDS-kit.

| Contract | Legacy | Canonical |
| --- | --- | --- |
| CSS tokens | --vms-* | --umds-* |
| CSS classes and prefixed DOM IDs | vms-* | umds-* |
| Browser JavaScript exports | VMSBasic, VMSAdvanced, VMSStructural, VMSFiles, VMSInteraction, VMSPatterns | UMDSBasic, UMDSAdvanced, UMDSStructural, UMDSFiles, UMDSInteraction, UMDSPatterns |
| Theme preference | vms-theme | umds-theme |

All canonical CSS/JS/HTML must be upgraded together. Public unprefixed selectors and component methods are unchanged. The optional tokens/legacy-vms.css file, loaded after tokens/tokens.css, exposes legacy token names as read aliases in the root and dark body scopes. It is not a two-way override mechanism. Old class names and DOM IDs are not accepted by the new runtime; update consumer markup, CSS and JS selectors atomically. Browser global aliases point to the same new APIs; they do not translate old markup. The CommonJS export shape is unchanged. Theme initialization falls back to the old preference when no new preference exists, and explicit theme changes write both keys during transition.

Consumers can remain on their previous pinned version until the coordinated migration is approved. Never bulk-rename maritime domain identifiers, routes, business storage keys or product names. Monitoring Project and WordPress integrations must be separately reviewed and tested. No claim of drop-in compatibility for old markup. The optional token aliases, global export aliases and theme bridge are the only supported transition mechanisms.

Check the namespace tests and browser tests before merging. Keep legacy references only in compatibility code, migration documentation, and genuinely historical records.

The new canonical --umds-color-control-border token has the corresponding read-only --vms-color-control-border alias. Existing separator token is unchanged; consumers must migrate functional control references explicitly.

Legacy font-mono aliases remain readable but now resolve to the approved Inter/Arial text stack; no monospaced family is provided. New typography role tokens have matching legacy read aliases.


## Final preparation
UMDS namespace remains canonical; legacy compatibility aliases and documented redirects remain until explicitly retired. Verify aliases, imports, and asset paths on the exact release revision. No consumer changes or compatibility removal authorized. See [final readiness](FINAL_READINESS.md).
