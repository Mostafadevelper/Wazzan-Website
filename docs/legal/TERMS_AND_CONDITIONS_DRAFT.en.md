# Terms & Conditions

> DRAFT FOR OWNER REVIEW. Not approved, not in force, not legal advice.

These terms describe how Wazzan, truck weighbridge management software, is licensed and supported. They reflect how the licensing works in the software today.

## 1. Introduction and acceptance

These terms apply to the use of the Wazzan software and this website. They are a draft and are not yet in force.

**OWNER REVIEW NEEDED**

- [ ] Name the contracting party (the licensor) and define who the customer is. Decide how acceptance is recorded, for example at purchase or during installation.

## 2. Software licence and permitted use

Wazzan runs only with a licence file issued by your supplier. The file is signed, names the licensee and is bound to one computer. Wazzan checks it on the computer and does not start work without a valid licence.

A licence is intended for the licensee to operate its own weighbridge on the computer named in the licence. The editions in the software are Trial, which ends on a set date, and Lifetime, which has no end date.

**OWNER REVIEW NEEDED**

- [ ] Define the exact grant: who may use the software, for which sites and businesses, whether contractors or affiliates may use it, and whether reselling or hosting it for others is prohibited.
- [ ] Confirm the editions that will be sold and their names.

_Verified from: src/Infrastructure/Licensing/Licensing.cs; docs/user-guide/USER_GUIDE.md §7_

## 3. Single-computer lifetime licence

As the software works today:

- A licence is bound to one computer through its machine code.
- One licence covers every operating-system account on that computer. Each person still signs in with their own Wazzan user.
- A Lifetime licence has no end date. A Trial licence stops working on its expiry date.
- If the machine code changes, for example after reinstalling Windows or replacing the main board, the licence no longer matches and your supplier must issue a new one.
- Your supplier records one licence per machine code. A renewal or replacement is issued as a replacement for the earlier licence.

**OWNER REVIEW NEEDED**

- [ ] Decide whether and on what terms a licence can be moved to another computer, and whether replacement licences are free or charged.
- [ ] Define what “lifetime” means: the lifetime of the product version, the computer or the business. The software only knows that no end date is set.

_Verified from: docs/user-guide/USER_GUIDE.md §7; docs/release/KEY_MANAGEMENT.md; packaging/README-INSTALL.txt ("One licence covers every Windows account")_

## 4. Intellectual property

The Wazzan software, name, logo and documentation belong to their rights holder, who keeps its rights in them.

The business data you enter into Wazzan stays on your computer. Wazzan does not copy it to us.

**OWNER REVIEW NEEDED**

- [ ] Name the rights holder and decide the exact restrictions (copying, reverse engineering, redistribution, use of the name and logo). This wording is proposed and was not verified against any agreement.
- [ ] Confirm who owns the business data and any rights you need to support the customer.

## 5. User responsibilities

The business using Wazzan is responsible for:

- Keeping the licence file and the administrator account details safe, including the owner’s recovery code.
- Giving each person their own Wazzan user with only the permissions they need.
- Checking weights, prices and documents before issuing them. Manual weights need a permission and are recorded in the audit log.
- Following the laws that apply to its weighing records, invoices and taxes. Invoices in this version have no tax lines.

**OWNER REVIEW NEEDED**

- [ ] Confirm this list with legal counsel and add any legal duties that apply to the business.

_Verified from: docs/user-guide/USER_GUIDE.md §3, §10_

## 6. Data backup responsibilities

Wazzan keeps the data on your computer, so protecting it is your responsibility:

- Set up backup encryption in Settings. Until you do, Wazzan makes no backup.
- Choose a safe backup location, preferably separate from the computer, and check that backups are being made.
- Keep the backup password and the recovery key safe. Without them no backup can be restored, even by your supplier.
- Close Wazzan for other Windows accounts before restoring. A restore replaces the data of every account, and an older backup brings back older ticket, receipt and invoice numbers.

**OWNER REVIEW NEEDED**

- [ ] State whether the supplier offers any help with lost passwords or damaged data, and on what terms.

_Verified from: docs/user-guide/USER_GUIDE.md §6; packaging/README-INSTALL.txt ("Restoring a backup")_

## 7. Software updates

New versions are published as downloads on the official releases page. Wazzan does not update itself.

The Windows installer is designed to keep your data when you upgrade or uninstall, and Wazzan keeps copies made before upgrades and restores.

**OWNER REVIEW NEEDED**

- [ ] Decide which updates and new versions a Lifetime licence includes, how long a version is maintained, and whether major versions are paid.
- [ ] Pre-release and release-candidate builds are for testing only. State the terms that apply to testers.

_Verified from: docs/release/WINDOWS_INSTALLER.md; Source search: no update code_

## 8. Support limitations

Support is provided through the contact details on the Support page. For licence questions, have your licence number and machine code ready.

Support cannot open your data. The database and backups stay on your computer and are encrypted.

**OWNER REVIEW NEEDED**

- [ ] Set support hours, languages, channels and response targets, and say whether support is free, time-limited or paid.
- [ ] State what is excluded, for example custom development, on-site visits, hardware and scale-indicator integration.

_Verified from: docs/user-guide/USER_GUIDE.md §6 ("including your supplier"), §7_

## 9. Known limits of this version

As described in the user guide:

- Live readings from a physical scale indicator are not available yet. Only a built-in simulator exists as a device, and users with permission enter weights manually.
- Invoices do not include tax lines.

**OWNER REVIEW NEEDED**

- [ ] Update this list for every release. Describe macOS support here once a macOS release is published.

_Verified from: docs/user-guide/USER_GUIDE.md §10_

## 10. Warranty and limitation of liability

Warranty terms and limits of liability depend on the law that applies and on your agreement with the supplier. None are stated here yet.

**OWNER REVIEW NEEDED**

- [ ] This section needs wording from a qualified lawyer: warranty disclaimer, limitation of liability, indemnity and any consumer-law exceptions. No text has been invented.

## 11. Termination and licence revocation

A licence with an end date stops working on that date. Wazzan then shows the activation screen and nobody can sign in until a valid licence is installed. Your data is not changed or deleted. Warnings appear before a licence ends.

Wazzan has no online check, so a licence cannot be switched off remotely.

**OWNER REVIEW NEEDED**

- [ ] Define when a licence may be terminated or revoked (for example non-payment or misuse) and how this works, given that the software cannot revoke a licence remotely.
- [ ] State what happens to data and backups after termination, and whether any refund applies.

_Verified from: docs/user-guide/USER_GUIDE.md §7 ("At expiry"); Source search: no licence revocation code_

## 12. Changes to these terms

These terms may change. The current version is the one shown on this page.

**OWNER REVIEW NEEDED**

- [ ] Set the effective date, how customers are told about changes, and whether changes apply to existing licences.

## 13. Governing law and contact

Questions about these terms can be sent through the Support channels below.

_(Support contact options appear here.)_

**OWNER REVIEW NEEDED**

- [ ] Name the governing law and the courts or arbitration that apply.

---

### Review checklist (19)

- [ ] 1. Introduction and acceptance: Name the contracting party (the licensor) and define who the customer is. Decide how acceptance is recorded, for example at purchase or during installation.
- [ ] 2. Software licence and permitted use: Define the exact grant: who may use the software, for which sites and businesses, whether contractors or affiliates may use it, and whether reselling or hosting it for others is prohibited.
- [ ] 2. Software licence and permitted use: Confirm the editions that will be sold and their names.
- [ ] 3. Single-computer lifetime licence: Decide whether and on what terms a licence can be moved to another computer, and whether replacement licences are free or charged.
- [ ] 3. Single-computer lifetime licence: Define what “lifetime” means: the lifetime of the product version, the computer or the business. The software only knows that no end date is set.
- [ ] 4. Intellectual property: Name the rights holder and decide the exact restrictions (copying, reverse engineering, redistribution, use of the name and logo). This wording is proposed and was not verified against any agreement.
- [ ] 4. Intellectual property: Confirm who owns the business data and any rights you need to support the customer.
- [ ] 5. User responsibilities: Confirm this list with legal counsel and add any legal duties that apply to the business.
- [ ] 6. Data backup responsibilities: State whether the supplier offers any help with lost passwords or damaged data, and on what terms.
- [ ] 7. Software updates: Decide which updates and new versions a Lifetime licence includes, how long a version is maintained, and whether major versions are paid.
- [ ] 7. Software updates: Pre-release and release-candidate builds are for testing only. State the terms that apply to testers.
- [ ] 8. Support limitations: Set support hours, languages, channels and response targets, and say whether support is free, time-limited or paid.
- [ ] 8. Support limitations: State what is excluded, for example custom development, on-site visits, hardware and scale-indicator integration.
- [ ] 9. Known limits of this version: Update this list for every release. Describe macOS support here once a macOS release is published.
- [ ] 10. Warranty and limitation of liability: This section needs wording from a qualified lawyer: warranty disclaimer, limitation of liability, indemnity and any consumer-law exceptions. No text has been invented.
- [ ] 11. Termination and licence revocation: Define when a licence may be terminated or revoked (for example non-payment or misuse) and how this works, given that the software cannot revoke a licence remotely.
- [ ] 11. Termination and licence revocation: State what happens to data and backups after termination, and whether any refund applies.
- [ ] 12. Changes to these terms: Set the effective date, how customers are told about changes, and whether changes apply to existing licences.
- [ ] 13. Governing law and contact: Name the governing law and the courts or arbitration that apply.
