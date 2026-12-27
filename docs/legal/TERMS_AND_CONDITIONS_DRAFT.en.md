# Terms & Conditions

> DRAFT FOR OWNER REVIEW. Not approved, not in force, not legal advice.

These terms describe how Wazzan, truck weighbridge management software, is licensed, updated and supported. They combine how the licensing works in the software today with the product owner’s licensing policy.

## 1. Introduction and acceptance

These terms apply to the use of the Wazzan software and this website. They are a draft and are not yet in force.

**OWNER REVIEW NEEDED**

- [ ] Name the contracting party (the licensor) and define who the customer is. Decide how acceptance is recorded, for example at purchase or during installation.

## 2. Software licence and permitted use

Wazzan runs only with a licence file issued by your supplier. The file is signed, names the licensee and is bound to one computer. Wazzan checks it on the computer and does not start work without a valid licence.

A Lifetime Licence grants the customer perpetual use of the purchased major version of Wazzan on one authorised computer. For example, a licence bought for version 1.x lets you use version 1.x on that computer without a time limit.

A Lifetime Licence is the right to use the purchased major version. It is separate from free updates and from major version upgrades, which are described below.

A licence is intended for the licensee to operate its own weighbridge on the computer named in the licence. Wazzan also has a Trial edition, which ends on a set date.

**OWNER REVIEW NEEDED**

- [ ] Define the exact grant: who may use the software, for which sites and businesses, whether contractors or affiliates may use it, and whether reselling or hosting it for others is prohibited.
- [ ] Confirm the editions that will be sold and their names, and what “authorised computer” means in the final contract.

_Verified from: src/Infrastructure/Licensing/Licensing.cs; docs/user-guide/USER_GUIDE.md §7_

## 3. Single-computer lifetime licence

A Lifetime Licence is valid for one computer. As the software works today:

- A licence is bound to one computer through its machine code (also called the Machine ID).
- One licence covers every operating-system account on that computer. Each person still signs in with their own Wazzan user.
- A Lifetime Licence has no end date. A Trial licence stops working on its expiry date.
- If the machine code changes, for example after reinstalling Windows or replacing the main board, the licence no longer matches, so a new licence file is needed from your supplier (see “Free licence reissue” below).
- Your supplier records one licence per machine code. A renewal or replacement is issued as a replacement for the earlier licence.

If your computer is damaged or replaced, or its machine code changes, see “Free licence reissue” below.

_Verified from: docs/user-guide/USER_GUIDE.md §7; docs/release/KEY_MANAGEMENT.md; packaging/README-INSTALL.txt ("One licence covers every Windows account")_

## 4. Free licence reissue

After a support review, your supplier reissues a Lifetime Licence free of charge in these cases:

- The original computer is damaged, replaced or unusable.
- Windows is reinstalled and the Machine ID (machine code) changes.
- The motherboard is replaced and the Machine ID (machine code) changes.

The support team must review the ownership of the licence and the replacement request before a licence is reissued.

When a replacement licence is issued, the customer is contractually required to stop using the previous licence and to stop using Wazzan on the original computer under that licence.

This is a contractual obligation. The software does not enforce it: see “Licence reissue: what the software does today” in the next clause.

To ask for a reissue, contact support using the details on the Support page.

**OWNER REVIEW NEEDED**

- [ ] Define what support reviews as proof of ownership and how it checks the replacement request. No procedure is invented here.
- [ ] Decide what happens to requests outside these three cases, and whether any limit on how often a licence may be reissued applies. None is stated here.
- [ ] Wording approved earlier that is not part of the final policy is not in the binding text. The obligation to stop using the previous licence is separate and is stated in the binding text. The requirement that the old computer be deactivated or shown to be inaccessible is intentionally excluded, because the software cannot deactivate a licence. Confirm whether to restore any of these commercial points: a general rule that one licence is active on only one computer at a time; no arbitrary limits on genuine hardware replacement; review of suspicious or abusive requests.
- [ ] Decide whether the customer must confirm in writing that the previous licence is no longer used, who may check this, and what remedies apply if the obligation is not kept. None is stated or invented here, and the software cannot check it.
- [ ] Decide how requests are made and how fast they are handled. No response time is promised.
- [ ] Confirm that free reissue applies to Lifetime Licences only, as written, and not to Trial licences.

## 5. Licence reissue: what the software does today

The reissue policy above is commercial. The software works like this today:

- Supported: a licence file is bound to one machine code. Once a request is approved, whether for a replacement computer or because a Windows reinstall or a motherboard replacement changed the machine code, your supplier issues a new licence for the new machine code as a replacement for the earlier licence, and the supplier’s licence tool records the replacement.
- Not supported: the current offline licensing system has no remote deactivation. The old licence is not disabled technically, and the old licence file may keep working on the original computer if Wazzan still runs there.
- Not supported: the software cannot tell whether the original computer is still in use. A licence file works only on the computer whose machine code it names, so after a reissue the earlier file still matches the original computer.
- Contractual, not technical: the customer’s obligation to stop using the previous licence, and to stop using Wazzan on the original computer under it, rests on the contract. The software does not check or enforce it. Wazzan has no remote deactivation and cannot remotely revoke or disable the old licence.
- Not defined: the software has no technical procedure for verifying ownership or the replacement request. The support team reviews each request.

**OWNER REVIEW NEEDED**

- [ ] Decide whether the software should ever support deactivation. That would be a separate technical change; none is made or promised here.

## 6. Intellectual property

The Wazzan software, name, logo and documentation belong to their rights holder, who keeps its rights in them.

The business data you enter into Wazzan stays on your computer. Wazzan does not copy it to us.

**OWNER REVIEW NEEDED**

- [ ] Name the rights holder and decide the exact restrictions (copying, reverse engineering, redistribution, use of the name and logo). This wording is proposed and was not verified against any agreement.
- [ ] Confirm who owns the business data and any rights you need to support the customer.

## 7. User responsibilities

The business using Wazzan is responsible for:

- Keeping the licence file and the administrator account details safe, including the owner’s recovery code.
- Giving each person their own Wazzan user with only the permissions they need.
- Checking weights, prices and documents before issuing them. Manual weights need a permission and are recorded in the audit log.
- Following the laws that apply to its weighing records, invoices and taxes. Invoices in this version have no tax lines.

**OWNER REVIEW NEEDED**

- [ ] Confirm this list with legal counsel and add any legal duties that apply to the business.

_Verified from: docs/user-guide/USER_GUIDE.md §3, §10_

## 8. Data backup responsibilities

Wazzan keeps the data on your computer, so protecting it is your responsibility:

- Set up backup encryption in Settings. Until you do, Wazzan makes no backup.
- Choose a safe backup location, preferably separate from the computer, and check that backups are being made.
- Keep the backup password and the recovery key safe. Without them no backup can be restored, even by your supplier.
- Close Wazzan for other Windows accounts before restoring. A restore replaces the data of every account, and an older backup brings back older ticket, receipt and invoice numbers.

**OWNER REVIEW NEEDED**

- [ ] State whether the supplier offers any help with lost passwords or damaged data, and on what terms.

_Verified from: docs/user-guide/USER_GUIDE.md §6; packaging/README-INSTALL.txt ("Restoring a backup")_

## 9. Free updates

New versions are published as downloads on the official releases page. Wazzan does not update itself, so you choose when to install a new version.

A Lifetime Licence includes the following updates for the major version you purchased, at no additional cost:

- Bug fixes.
- Security updates.
- Performance improvements.
- Minor features and enhancements.
- Other updates within the licensed major version.

For example, a customer licensed for version 1.x receives the eligible 1.x updates for free.

The Windows installer is designed to keep your data when you upgrade or uninstall, and Wazzan keeps copies made before upgrades and restores.

**OWNER REVIEW NEEDED**

- [ ] Define “eligible”: confirm whether any update inside a major version could be excluded or discontinued, and whether a major version has an end-of-support date.
- [ ] Pre-release and release-candidate builds are for testing only. State the terms that apply to testers.

_Verified from: docs/release/WINDOWS_INSTALLER.md; Source search: no update code_

## 10. Major version upgrades

A major version upgrade, such as the step from version 1.x to version 2.0, may require a separate purchase or an upgrade fee. This is not automatic, and not every major upgrade is necessarily paid.

The price and conditions of an upgrade are announced in advance, before you buy it. Existing customers are not charged automatically.

Your Lifetime Licence for the major version you purchased keeps its right to use that version. Choosing not to upgrade does not end that right.

**OWNER REVIEW NEEDED**

- [ ] Decide how a major version is identified and how upgrade prices and conditions are announced. No upgrade price, discount or free-upgrade promise is stated here.
- [ ] Technical note: the current licence file records no product version, and the software does not itself limit a licence to one major version. This text states the commercial policy only. If the limit must also be enforced by the software for version 2.0, that needs a separate technical decision outside this website.

## 11. Support limitations

Support is provided through the contact details on the Support page. For licence questions, have your licence number and machine code ready.

Support cannot open your data. The database and backups stay on your computer and are encrypted.

**OWNER REVIEW NEEDED**

- [ ] Set support hours, languages, channels and response targets, and say whether support is free, time-limited or paid.
- [ ] State what is excluded, for example custom development, on-site visits, hardware and scale-indicator integration.

_Verified from: docs/user-guide/USER_GUIDE.md §6 ("including your supplier"), §7_

## 12. Known limits of this version

As described in the user guide:

- Live readings from a physical scale indicator are not available yet. Only a built-in simulator exists as a device, and users with permission enter weights manually.
- Invoices do not include tax lines.

**OWNER REVIEW NEEDED**

- [ ] Update this list for every release. Describe macOS support here once a macOS release is published.

_Verified from: docs/user-guide/USER_GUIDE.md §10_

## 13. Warranty and limitation of liability

Warranty terms and limits of liability depend on the law that applies and on your agreement with the supplier. None are stated here yet.

**OWNER REVIEW NEEDED**

- [ ] This section needs wording from a qualified lawyer: warranty disclaimer, limitation of liability, indemnity and any consumer-law exceptions. No text has been invented.

## 14. Termination and licence revocation

A licence with an end date stops working on that date. Wazzan then shows the activation screen and nobody can sign in until a valid licence is installed. Your data is not changed or deleted. Warnings appear before a licence ends.

Wazzan has no online check, so a licence cannot be switched off remotely.

**OWNER REVIEW NEEDED**

- [ ] Define when a licence may be terminated or revoked (for example non-payment or misuse) and how this works, given that the software cannot revoke a licence remotely.
- [ ] State what happens to data and backups after termination, and whether any refund applies.

_Verified from: docs/user-guide/USER_GUIDE.md §7 ("At expiry"); Source search: no licence revocation code_

## 15. Changes to these terms

These terms may change. The current version is the one shown on this page.

**OWNER REVIEW NEEDED**

- [ ] Set the effective date, how customers are told about changes, and whether changes apply to existing licences.

## 16. Governing law and contact

Questions about these terms can be sent through the Support channels below.

_(Support contact options appear here.)_

**OWNER REVIEW NEEDED**

- [ ] Name the governing law and the courts or arbitration that apply.

---

### Review checklist (26)

- [ ] 1. Introduction and acceptance: Name the contracting party (the licensor) and define who the customer is. Decide how acceptance is recorded, for example at purchase or during installation.
- [ ] 2. Software licence and permitted use: Define the exact grant: who may use the software, for which sites and businesses, whether contractors or affiliates may use it, and whether reselling or hosting it for others is prohibited.
- [ ] 2. Software licence and permitted use: Confirm the editions that will be sold and their names, and what “authorised computer” means in the final contract.
- [ ] 4. Free licence reissue: Define what support reviews as proof of ownership and how it checks the replacement request. No procedure is invented here.
- [ ] 4. Free licence reissue: Decide what happens to requests outside these three cases, and whether any limit on how often a licence may be reissued applies. None is stated here.
- [ ] 4. Free licence reissue: Wording approved earlier that is not part of the final policy is not in the binding text. The obligation to stop using the previous licence is separate and is stated in the binding text. The requirement that the old computer be deactivated or shown to be inaccessible is intentionally excluded, because the software cannot deactivate a licence. Confirm whether to restore any of these commercial points: a general rule that one licence is active on only one computer at a time; no arbitrary limits on genuine hardware replacement; review of suspicious or abusive requests.
- [ ] 4. Free licence reissue: Decide whether the customer must confirm in writing that the previous licence is no longer used, who may check this, and what remedies apply if the obligation is not kept. None is stated or invented here, and the software cannot check it.
- [ ] 4. Free licence reissue: Decide how requests are made and how fast they are handled. No response time is promised.
- [ ] 4. Free licence reissue: Confirm that free reissue applies to Lifetime Licences only, as written, and not to Trial licences.
- [ ] 5. Licence reissue: what the software does today: Decide whether the software should ever support deactivation. That would be a separate technical change; none is made or promised here.
- [ ] 6. Intellectual property: Name the rights holder and decide the exact restrictions (copying, reverse engineering, redistribution, use of the name and logo). This wording is proposed and was not verified against any agreement.
- [ ] 6. Intellectual property: Confirm who owns the business data and any rights you need to support the customer.
- [ ] 7. User responsibilities: Confirm this list with legal counsel and add any legal duties that apply to the business.
- [ ] 8. Data backup responsibilities: State whether the supplier offers any help with lost passwords or damaged data, and on what terms.
- [ ] 9. Free updates: Define “eligible”: confirm whether any update inside a major version could be excluded or discontinued, and whether a major version has an end-of-support date.
- [ ] 9. Free updates: Pre-release and release-candidate builds are for testing only. State the terms that apply to testers.
- [ ] 10. Major version upgrades: Decide how a major version is identified and how upgrade prices and conditions are announced. No upgrade price, discount or free-upgrade promise is stated here.
- [ ] 10. Major version upgrades: Technical note: the current licence file records no product version, and the software does not itself limit a licence to one major version. This text states the commercial policy only. If the limit must also be enforced by the software for version 2.0, that needs a separate technical decision outside this website.
- [ ] 11. Support limitations: Set support hours, languages, channels and response targets, and say whether support is free, time-limited or paid.
- [ ] 11. Support limitations: State what is excluded, for example custom development, on-site visits, hardware and scale-indicator integration.
- [ ] 12. Known limits of this version: Update this list for every release. Describe macOS support here once a macOS release is published.
- [ ] 13. Warranty and limitation of liability: This section needs wording from a qualified lawyer: warranty disclaimer, limitation of liability, indemnity and any consumer-law exceptions. No text has been invented.
- [ ] 14. Termination and licence revocation: Define when a licence may be terminated or revoked (for example non-payment or misuse) and how this works, given that the software cannot revoke a licence remotely.
- [ ] 14. Termination and licence revocation: State what happens to data and backups after termination, and whether any refund applies.
- [ ] 15. Changes to these terms: Set the effective date, how customers are told about changes, and whether changes apply to existing licences.
- [ ] 16. Governing law and contact: Name the governing law and the courts or arbitration that apply.
