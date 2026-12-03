# Universal Monitoring Design System Kit — completed namespace migration

Status: owner-authorized legacy cleanup, 2026-12-03. Stable release acceptance is separate.

| Retired contract | Canonical contract |
| --- | --- |
| `--vms-*` CSS tokens | `--umds-*` |
| `vms-*` CSS classes / DOM IDs | `umds-*` |
| VMSBasic, VMSAdvanced, VMSStructural, VMSFiles, VMSInteraction, VMSPatterns | UMDSBasic, UMDSAdvanced, UMDSStructural, UMDSFiles, UMDSInteraction, UMDSPatterns |
| `vms-theme` storage key | `umds-theme` and account-scoped UMDS preferences |

The compatibility stylesheet `tokens/legacy-vms.css` is retired and removed from the active tree. No VMS global exports are published. CommonJS exports, canonical component methods and unprefixed public selectors remain unchanged. The one-time storage migration preserves a valid old theme when no new theme exists and then removes the retired key. Existing account preferences remain authoritative. There is no ongoing dual read/write or storage-event compatibility. Classic and Workspace route redirects are unrelated to the retired namespace and remain supported.

Consumers must upgrade CSS imports, custom properties, markup and JavaScript together. Remove the compatibility stylesheet import; map old names to their canonical counterparts. Do not bulk-rename domain identifiers, product names or unrelated storage keys. Existing consumers can remain on their previous pinned revision, including [the prior compatibility file](https://github.com/eznzz/UMDS-kit/blob/542a4b6e01a0c56cd267328922b0db60231b7e30/tokens/legacy-vms.css), until coordinated migration is authorized and verified. Do not modify consumer repositories without explicit scope. The static suite prohibits retired names in active code except the isolated storage migration; browser coverage verifies the canonical exports and preferences. See [integration](integration.md) and [Final readiness](FINAL_READINESS.md).
