/**
 * Where the verified facts in each legal section come from (paths in the private Wazzan repository).
 * Used only by scripts/export-legal-drafts.mjs for the owner's review copy. It is not shipped in the website bundle.
 */
export const legalSources: Record<string, Record<string, string[]>> = {
  privacy: {
    scope: ['docs/user-guide/USER_GUIDE.md §1'],
    collected: [
      'src/Domain/Entities/Customer.cs, Driver.cs, Vehicle.cs, src/Domain/Security/User.cs, AuditEntry.cs',
      'docs/user-guide/USER_GUIDE.md §2, §3, §8',
      'Source search: no HttpClient, sockets, telemetry, analytics or update code under src/ (excluding obj/bin)',
    ],
    'local-storage': ['packaging/README-INSTALL.txt ("Where the data is")', 'docs/user-guide/USER_GUIDE.md §10 (macOS key file 0600)'],
    licence: [
      'src/Infrastructure/Licensing/Licensing.cs (payload fields, ECDSA P-256 verification, machine fingerprint)',
      'docs/release/KEY_MANAGEMENT.md ("Issuance log")',
      'docs/user-guide/USER_GUIDE.md §7',
    ],
    backup: ['docs/user-guide/USER_GUIDE.md §6', 'src/Infrastructure/Maintenance/BackupCrypto.cs'],
    protection: [
      'src/Infrastructure/Maintenance/BackupCrypto.cs (AES-256-GCM)',
      'src/Infrastructure/Security/SecurityPersistence.cs (PBKDF2-HMAC-SHA256)',
      'docs/user-guide/USER_GUIDE.md §8 (chained audit log)',
    ],
    'third-parties': ['Website source: GitHub Pages hosting, GitHub Releases API, wa.me links, localStorage keys wazzan.*'],
    retention: [
      'docs/user-guide/USER_GUIDE.md §10 (audit log kept indefinitely, O-03)',
      'docs/status/04-DECISIONS_REGISTER.md O-03',
      'Source search: only DeleteRoleUseCase exists; entities use IsActive/Deactivate',
    ],
  },
  terms: {
    licence: ['src/Infrastructure/Licensing/Licensing.cs', 'docs/user-guide/USER_GUIDE.md §7'],
    'single-computer': ['docs/user-guide/USER_GUIDE.md §7', 'docs/release/KEY_MANAGEMENT.md', 'packaging/README-INSTALL.txt ("One licence covers every Windows account")'],
    responsibilities: ['docs/user-guide/USER_GUIDE.md §3, §10'],
    backups: ['docs/user-guide/USER_GUIDE.md §6', 'packaging/README-INSTALL.txt ("Restoring a backup")'],
    updates: ['docs/release/WINDOWS_INSTALLER.md', 'Source search: no update code'],
    support: ['docs/user-guide/USER_GUIDE.md §6 ("including your supplier"), §7'],
    limits: ['docs/user-guide/USER_GUIDE.md §10'],
    termination: ['docs/user-guide/USER_GUIDE.md §7 ("At expiry")', 'Source search: no licence revocation code'],
  },
};
