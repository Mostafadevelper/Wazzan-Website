# Privacy Policy

> DRAFT FOR OWNER REVIEW. Not approved, not in force, not legal advice.

This policy explains how the Wazzan website and the Wazzan desktop application handle information. It describes how the software works today, based on its source code and documentation.

## 1. Scope

It covers two things: this website, and the Wazzan desktop application that runs on your own computer.

Wazzan is used by weighbridge businesses. The business that installs Wazzan decides what data is entered into it and why. That business is responsible for the people and companies whose data it records.

**OWNER REVIEW NEEDED**

- [ ] Name the legal entity that publishes Wazzan and is the contact for this policy. The company name is intentionally empty in the website configuration.

_Verified from: docs/user-guide/USER_GUIDE.md §1_

## 2. Information collected by the application

Wazzan stores the information that you and your staff enter, and the results of weighing work:

- Wazzan users: display name, user name, role and permissions, and last sign-in time. Passwords are stored only as salted hashes, never as readable text.
- Customers: name, contact details, tax number, currency, credit limit and balance.
- Drivers: name, driving licence number and expiry date, contact details, and the customer they belong to.
- Vehicles: plate number or description, vehicle type, owner, assigned driver, registration expiry date and tare weight history.
- Weighings, payments, invoices, receipts and tickets, including the weights recorded and who entered any manual weight.
- Business details printed on tickets: business name, address, phone number and an optional logo.
- An audit log of sign-ins and sensitive actions: time, user name, action and details.

**OWNER REVIEW NEEDED**

- [ ] The statement that the application sends nothing out comes from inspecting its source code (no internet client, telemetry, analytics or update code was found). Confirm it by monitoring the network traffic of a release build before publishing it as a promise.
- [ ] Confirm that no personal data beyond the items listed is collected.

_Verified from: src/Domain/Entities/Customer.cs, Driver.cs, Vehicle.cs, src/Domain/Security/User.cs, AuditEntry.cs; docs/user-guide/USER_GUIDE.md §2, §3, §8; Source search: no HttpClient, sockets, telemetry, analytics or update code under src/ (excluding obj/bin)_

## 3. Local data storage

All of this information is stored on the computer where Wazzan is installed. The application contains no component that sends it to us or to anyone else.

On Windows, the business data of every Windows account on the computer is kept in one shared, encrypted database. Each Windows account also has its own small settings file (the theme), a log file, and a folder of printed and exported documents.

The key that opens the database is stored on the same computer. On Windows it is protected by Windows for that computer only, so the database cannot be opened on another computer without restoring a backup. On macOS the key is a file that only its owner account can read.

**OWNER REVIEW NEEDED**

- [ ] File locations and folder names may change in the final release (the product was renamed from ScalePro). Confirm them before listing paths publicly.

_Verified from: packaging/README-INSTALL.txt ("Where the data is"); docs/user-guide/USER_GUIDE.md §10 (macOS key file 0600)_

## 4. Licence and activation information

Wazzan needs a licence file to run. The licence is a signed file issued by your supplier. It contains a licence number, the licensee name, the edition (for example Trial or Lifetime), the issue date, the expiry date if there is one, and the machine code of the computer it is bound to.

The machine code is a one-way hash (SHA-256) of the operating system’s machine identifier. Wazzan shows it on the activation screen. To activate, you send the machine code to your supplier and install the licence file you receive. Activation does not need an internet connection, and the licence is checked on the computer itself.

Your supplier keeps a record of each licence it issues: licence number, licensee name, a reference such as an order or customer number, the machine code and the edition.

**OWNER REVIEW NEEDED**

- [ ] Confirm who the supplier is and how long issuance records are kept. The documentation does not state a retention period.
- [ ] Confirm whether the licensee name or other contact details are collected anywhere besides the issuance record.

_Verified from: src/Infrastructure/Licensing/Licensing.cs (payload fields, ECDSA P-256 verification, machine fingerprint); docs/release/KEY_MANAGEMENT.md ("Issuance log"); docs/user-guide/USER_GUIDE.md §7_

## 5. Backup and restore

Backups are made only after you set up backup encryption. Each backup is one encrypted file written to the folder you choose, for example on a USB drive or a network share. You choose a backup password, and Wazzan shows a recovery key once, which you must keep safe.

A backup contains all of the business data described above, and Wazzan encrypts it before it is written. Without the password or the recovery key nobody can restore a backup, including your supplier. You decide where backups are kept and who can reach that location.

Restoring a backup replaces the data on that computer for every Windows account.

_Verified from: docs/user-guide/USER_GUIDE.md §6; src/Infrastructure/Maintenance/BackupCrypto.cs_

## 6. Data protection

Wazzan includes these protections, as described in its source code and documentation:

- The database that holds business data is encrypted.
- Backups are encrypted with AES-256-GCM.
- Sign-in passwords are stored as PBKDF2-HMAC-SHA256 hashes.
- Roles and permissions limit what each user can see and do.
- The audit log is chained, so a changed or removed entry can be detected.

**OWNER REVIEW NEEDED**

- [ ] No independent security review or certification is claimed. Do not add such claims unless a review has been done.
- [ ] Add any statement about compliance with data-protection laws only after legal review. The project’s requirements document lists this as an open question.

_Verified from: src/Infrastructure/Maintenance/BackupCrypto.cs (AES-256-GCM); src/Infrastructure/Security/SecurityPersistence.cs (PBKDF2-HMAC-SHA256); docs/user-guide/USER_GUIDE.md §8 (chained audit log)_

## 7. Third-party services

The Wazzan application does not integrate with any third-party service.

This website is hosted on GitHub Pages. When you visit it, GitHub receives technical request data such as your IP address, as described in GitHub’s own privacy statement. The Download and Releases pages ask the public GitHub Releases service for the list of releases, and downloads are served from GitHub.

The WhatsApp links open WhatsApp, a Meta service, only when you click them. Your conversation is then covered by WhatsApp’s own terms and privacy policy.

The website has no accounts, forms, advertising, analytics or tracking cookies. Your browser stores a few preferences on your device only: language, appearance, accent color and a short-lived copy of the release list. They are not sent anywhere.

**OWNER REVIEW NEEDED**

- [ ] If analytics, a contact form or another service is added later, update this section first.

_Verified from: Website source: GitHub Pages hosting, GitHub Releases API, wa.me links, localStorage keys wazzan.*_

## 8. Data retention

The business that uses Wazzan decides how long its data is kept. The data stays on its computer until the business removes it. We do not receive or hold it.

Inside the application, users, customers, drivers and vehicles are deactivated rather than erased, so past weighings and documents stay complete. The audit log is kept indefinitely. We found no feature that permanently erases individual customers, drivers, vehicles or weighings.

The website does not store visitor data on a server. You can remove the preferences in your browser by clearing the site’s data.

**OWNER REVIEW NEEDED**

- [ ] Decide the audit-log retention period (open decision O-03 in the project register) and whether a procedure for permanent erasure will be offered.
- [ ] State how long licence issuance records are kept.

_Verified from: docs/user-guide/USER_GUIDE.md §10 (audit log kept indefinitely, O-03); docs/status/04-DECISIONS_REGISTER.md O-03; Source search: only DeleteRoleUseCase exists; entities use IsActive/Deactivate_

## 9. Your rights and privacy inquiries

Information in Wazzan is held on the computers of the businesses that use it. If a weighbridge business records your information, for example as a customer or driver, contact that business to ask about, correct or remove it.

For questions about this website, licence records or this policy, use the contact details on the Support page.

**OWNER REVIEW NEEDED**

- [ ] List the rights that apply (access, correction, deletion and others) and how requests are handled only after checking the data-protection law that applies to your customers and to you.
- [ ] Promise a response time only if you can meet it.

## 10. Contact

Privacy questions can be sent through the Support channels below.

_(Support contact options appear here.)_

**OWNER REVIEW NEEDED**

- [ ] Add a dedicated privacy email address when one exists.

## 11. Changes to this policy

This policy may change. The current version is the one shown on this page.

**OWNER REVIEW NEEDED**

- [ ] Set the effective date and how changes are announced before publishing.

---

### Review checklist (15)

- [ ] 1. Scope: Name the legal entity that publishes Wazzan and is the contact for this policy. The company name is intentionally empty in the website configuration.
- [ ] 2. Information collected by the application: The statement that the application sends nothing out comes from inspecting its source code (no internet client, telemetry, analytics or update code was found). Confirm it by monitoring the network traffic of a release build before publishing it as a promise.
- [ ] 2. Information collected by the application: Confirm that no personal data beyond the items listed is collected.
- [ ] 3. Local data storage: File locations and folder names may change in the final release (the product was renamed from ScalePro). Confirm them before listing paths publicly.
- [ ] 4. Licence and activation information: Confirm who the supplier is and how long issuance records are kept. The documentation does not state a retention period.
- [ ] 4. Licence and activation information: Confirm whether the licensee name or other contact details are collected anywhere besides the issuance record.
- [ ] 6. Data protection: No independent security review or certification is claimed. Do not add such claims unless a review has been done.
- [ ] 6. Data protection: Add any statement about compliance with data-protection laws only after legal review. The project’s requirements document lists this as an open question.
- [ ] 7. Third-party services: If analytics, a contact form or another service is added later, update this section first.
- [ ] 8. Data retention: Decide the audit-log retention period (open decision O-03 in the project register) and whether a procedure for permanent erasure will be offered.
- [ ] 8. Data retention: State how long licence issuance records are kept.
- [ ] 9. Your rights and privacy inquiries: List the rights that apply (access, correction, deletion and others) and how requests are handled only after checking the data-protection law that applies to your customers and to you.
- [ ] 9. Your rights and privacy inquiries: Promise a response time only if you can meet it.
- [ ] 10. Contact: Add a dedicated privacy email address when one exists.
- [ ] 11. Changes to this policy: Set the effective date and how changes are announced before publishing.
