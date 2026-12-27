import type { LegalContent } from './legalTypes';

export const legalEn: LegalContent = {
  draftBanner: 'Draft for owner review. This text describes how the software works today but has not been approved and is not yet in force.',
  draftVersion: 'Draft version {version}',
  reviewBadge: 'Owner review needed',
  reviewIntro: 'These points could not be verified from the application or its documentation, or need a decision:',
  contents: 'Contents',

  privacy: {
    title: 'Privacy Policy',
    lead: 'This policy explains how the Wazzan website and the Wazzan desktop application handle information. It describes how the software works today, based on its source code and documentation.',
    sections: [
      {
        id: 'scope',
        title: 'Scope',
        paragraphs: [
          'It covers two things: this website, and the Wazzan desktop application that runs on your own computer.',
          'Wazzan is used by weighbridge businesses. The business that installs Wazzan decides what data is entered into it and why. That business is responsible for the people and companies whose data it records.',
        ],
        review: ['Name the legal entity that publishes Wazzan and is the contact for this policy. The company name is intentionally empty in the website configuration.'],
      },
      {
        id: 'collected',
        title: 'Information collected by the application',
        paragraphs: ['Wazzan stores the information that you and your staff enter, and the results of weighing work:'],
        items: [
          'Wazzan users: display name, user name, role and permissions, and last sign-in time. Passwords are stored only as salted hashes, never as readable text.',
          'Customers: name, contact details, tax number, currency, credit limit and balance.',
          'Drivers: name, driving licence number and expiry date, contact details, and the customer they belong to.',
          'Vehicles: plate number or description, vehicle type, owner, assigned driver, registration expiry date and tare weight history.',
          'Weighings, payments, invoices, receipts and tickets, including the weights recorded and who entered any manual weight.',
          'Business details printed on tickets: business name, address, phone number and an optional logo.',
          'An audit log of sign-ins and sensitive actions: time, user name, action and details.',
        ],
        review: [
          'The statement that the application sends nothing out comes from inspecting its source code (no internet client, telemetry, analytics or update code was found). Confirm it by monitoring the network traffic of a release build before publishing it as a promise.',
          'Confirm that no personal data beyond the items listed is collected.',
        ],
      },
      {
        id: 'local-storage',
        title: 'Local data storage',
        paragraphs: [
          'All of this information is stored on the computer where Wazzan is installed. The application contains no component that sends it to us or to anyone else.',
          'On Windows, the business data of every Windows account on the computer is kept in one shared, encrypted database. Each Windows account also has its own small settings file (the theme), a log file, and a folder of printed and exported documents.',
          'The key that opens the database is stored on the same computer. On Windows it is protected by Windows for that computer only, so the database cannot be opened on another computer without restoring a backup. On macOS the key is a file that only its owner account can read.',
        ],
        review: ['File locations and folder names may change in the final release (the product was renamed from ScalePro). Confirm them before listing paths publicly.'],
      },
      {
        id: 'licence',
        title: 'Licence and activation information',
        paragraphs: [
          'Wazzan needs a licence file to run. The licence is a signed file issued by your supplier. It contains a licence number, the licensee name, the edition (for example Trial or Lifetime), the issue date, the expiry date if there is one, and the machine code of the computer it is bound to.',
          'The machine code is a one-way hash (SHA-256) of the operating system’s machine identifier. Wazzan shows it on the activation screen. To activate, you send the machine code to your supplier and install the licence file you receive. Activation does not need an internet connection, and the licence is checked on the computer itself.',
          'Your supplier keeps a record of each licence it issues: licence number, licensee name, a reference such as an order or customer number, the machine code and the edition.',
        ],
        review: [
          'Confirm who the supplier is and how long issuance records are kept. The documentation does not state a retention period.',
          'Confirm whether the licensee name or other contact details are collected anywhere besides the issuance record.',
        ],
      },
      {
        id: 'backup',
        title: 'Backup and restore',
        paragraphs: [
          'Backups are made only after you set up backup encryption. Each backup is one encrypted file written to the folder you choose, for example on a USB drive or a network share. You choose a backup password, and Wazzan shows a recovery key once, which you must keep safe.',
          'A backup contains all of the business data described above, and Wazzan encrypts it before it is written. Without the password or the recovery key nobody can restore a backup, including your supplier. You decide where backups are kept and who can reach that location.',
          'Restoring a backup replaces the data on that computer for every Windows account.',
        ],
      },
      {
        id: 'protection',
        title: 'Data protection',
        paragraphs: ['Wazzan includes these protections, as described in its source code and documentation:'],
        items: [
          'The database that holds business data is encrypted.',
          'Backups are encrypted with AES-256-GCM.',
          'Sign-in passwords are stored as PBKDF2-HMAC-SHA256 hashes.',
          'Roles and permissions limit what each user can see and do.',
          'The audit log is chained, so a changed or removed entry can be detected.',
        ],
        review: [
          'No independent security review or certification is claimed. Do not add such claims unless a review has been done.',
          'Add any statement about compliance with data-protection laws only after legal review. The project’s requirements document lists this as an open question.',
        ],
      },
      {
        id: 'third-parties',
        title: 'Third-party services',
        paragraphs: [
          'The Wazzan application does not integrate with any third-party service.',
          'This website is hosted on GitHub Pages. When you visit it, GitHub receives technical request data such as your IP address, as described in GitHub’s own privacy statement. The Download and Releases pages ask the public GitHub Releases service for the list of releases, and downloads are served from GitHub.',
          'The WhatsApp links open WhatsApp, a Meta service, only when you click them. Your conversation is then covered by WhatsApp’s own terms and privacy policy.',
          'The website has no accounts, forms, advertising, analytics or tracking cookies. Your browser stores a few preferences on your device only: language, appearance, accent color and a short-lived copy of the release list. They are not sent anywhere.',
        ],
        review: ['If analytics, a contact form or another service is added later, update this section first.'],
      },
      {
        id: 'retention',
        title: 'Data retention',
        paragraphs: [
          'The business that uses Wazzan decides how long its data is kept. The data stays on its computer until the business removes it. We do not receive or hold it.',
          'Inside the application, users, customers, drivers and vehicles are deactivated rather than erased, so past weighings and documents stay complete. The audit log is kept indefinitely. We found no feature that permanently erases individual customers, drivers, vehicles or weighings.',
          'The website does not store visitor data on a server. You can remove the preferences in your browser by clearing the site’s data.',
        ],
        review: [
          'Decide the audit-log retention period (open decision O-03 in the project register) and whether a procedure for permanent erasure will be offered.',
          'State how long licence issuance records are kept.',
        ],
      },
      {
        id: 'rights',
        title: 'Your rights and privacy inquiries',
        paragraphs: [
          'Information in Wazzan is held on the computers of the businesses that use it. If a weighbridge business records your information, for example as a customer or driver, contact that business to ask about, correct or remove it.',
          'For questions about this website, licence records or this policy, use the contact details on the Support page.',
        ],
        review: [
          'List the rights that apply (access, correction, deletion and others) and how requests are handled only after checking the data-protection law that applies to your customers and to you.',
          'Promise a response time only if you can meet it.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        paragraphs: ['Privacy questions can be sent through the Support channels below.'],
        showContact: true,
        review: ['Add a dedicated privacy email address when one exists.'],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        paragraphs: ['This policy may change. The current version is the one shown on this page.'],
        review: ['Set the effective date and how changes are announced before publishing.'],
      },
    ],
  },

  terms: {
    title: 'Terms & Conditions',
    lead: 'These terms describe how Wazzan, truck weighbridge management software, is licensed and supported. They reflect how the licensing works in the software today.',
    sections: [
      {
        id: 'acceptance',
        title: 'Introduction and acceptance',
        paragraphs: ['These terms apply to the use of the Wazzan software and this website. They are a draft and are not yet in force.'],
        review: ['Name the contracting party (the licensor) and define who the customer is. Decide how acceptance is recorded, for example at purchase or during installation.'],
      },
      {
        id: 'licence',
        title: 'Software licence and permitted use',
        paragraphs: [
          'Wazzan runs only with a licence file issued by your supplier. The file is signed, names the licensee and is bound to one computer. Wazzan checks it on the computer and does not start work without a valid licence.',
          'A licence is intended for the licensee to operate its own weighbridge on the computer named in the licence. The editions in the software are Trial, which ends on a set date, and Lifetime, which has no end date.',
        ],
        review: [
          'Define the exact grant: who may use the software, for which sites and businesses, whether contractors or affiliates may use it, and whether reselling or hosting it for others is prohibited.',
          'Confirm the editions that will be sold and their names.',
        ],
      },
      {
        id: 'single-computer',
        title: 'Single-computer lifetime licence',
        paragraphs: ['As the software works today:'],
        items: [
          'A licence is bound to one computer through its machine code.',
          'One licence covers every operating-system account on that computer. Each person still signs in with their own Wazzan user.',
          'A Lifetime licence has no end date. A Trial licence stops working on its expiry date.',
          'If the machine code changes, for example after reinstalling Windows or replacing the main board, the licence no longer matches and your supplier must issue a new one.',
          'Your supplier records one licence per machine code. A renewal or replacement is issued as a replacement for the earlier licence.',
        ],
        review: [
          'Decide whether and on what terms a licence can be moved to another computer, and whether replacement licences are free or charged.',
          'Define what “lifetime” means: the lifetime of the product version, the computer or the business. The software only knows that no end date is set.',
        ],
      },
      {
        id: 'ip',
        title: 'Intellectual property',
        paragraphs: [
          'The Wazzan software, name, logo and documentation belong to their rights holder, who keeps its rights in them.',
          'The business data you enter into Wazzan stays on your computer. Wazzan does not copy it to us.',
        ],
        review: [
          'Name the rights holder and decide the exact restrictions (copying, reverse engineering, redistribution, use of the name and logo). This wording is proposed and was not verified against any agreement.',
          'Confirm who owns the business data and any rights you need to support the customer.',
        ],
      },
      {
        id: 'responsibilities',
        title: 'User responsibilities',
        paragraphs: ['The business using Wazzan is responsible for:'],
        items: [
          'Keeping the licence file and the administrator account details safe, including the owner’s recovery code.',
          'Giving each person their own Wazzan user with only the permissions they need.',
          'Checking weights, prices and documents before issuing them. Manual weights need a permission and are recorded in the audit log.',
          'Following the laws that apply to its weighing records, invoices and taxes. Invoices in this version have no tax lines.',
        ],
        review: ['Confirm this list with legal counsel and add any legal duties that apply to the business.'],
      },
      {
        id: 'backups',
        title: 'Data backup responsibilities',
        paragraphs: ['Wazzan keeps the data on your computer, so protecting it is your responsibility:'],
        items: [
          'Set up backup encryption in Settings. Until you do, Wazzan makes no backup.',
          'Choose a safe backup location, preferably separate from the computer, and check that backups are being made.',
          'Keep the backup password and the recovery key safe. Without them no backup can be restored, even by your supplier.',
          'Close Wazzan for other Windows accounts before restoring. A restore replaces the data of every account, and an older backup brings back older ticket, receipt and invoice numbers.',
        ],
        review: ['State whether the supplier offers any help with lost passwords or damaged data, and on what terms.'],
      },
      {
        id: 'updates',
        title: 'Software updates',
        paragraphs: [
          'New versions are published as downloads on the official releases page. Wazzan does not update itself.',
          'The Windows installer is designed to keep your data when you upgrade or uninstall, and Wazzan keeps copies made before upgrades and restores.',
        ],
        review: [
          'Decide which updates and new versions a Lifetime licence includes, how long a version is maintained, and whether major versions are paid.',
          'Pre-release and release-candidate builds are for testing only. State the terms that apply to testers.',
        ],
      },
      {
        id: 'support',
        title: 'Support limitations',
        paragraphs: [
          'Support is provided through the contact details on the Support page. For licence questions, have your licence number and machine code ready.',
          'Support cannot open your data. The database and backups stay on your computer and are encrypted.',
        ],
        review: [
          'Set support hours, languages, channels and response targets, and say whether support is free, time-limited or paid.',
          'State what is excluded, for example custom development, on-site visits, hardware and scale-indicator integration.',
        ],
      },
      {
        id: 'limits',
        title: 'Known limits of this version',
        paragraphs: ['As described in the user guide:'],
        items: [
          'Live readings from a physical scale indicator are not available yet. Only a built-in simulator exists as a device, and users with permission enter weights manually.',
          'Invoices do not include tax lines.',
        ],
        review: ['Update this list for every release. Describe macOS support here once a macOS release is published.'],
      },
      {
        id: 'liability',
        title: 'Warranty and limitation of liability',
        paragraphs: ['Warranty terms and limits of liability depend on the law that applies and on your agreement with the supplier. None are stated here yet.'],
        review: ['This section needs wording from a qualified lawyer: warranty disclaimer, limitation of liability, indemnity and any consumer-law exceptions. No text has been invented.'],
      },
      {
        id: 'termination',
        title: 'Termination and licence revocation',
        paragraphs: [
          'A licence with an end date stops working on that date. Wazzan then shows the activation screen and nobody can sign in until a valid licence is installed. Your data is not changed or deleted. Warnings appear before a licence ends.',
          'Wazzan has no online check, so a licence cannot be switched off remotely.',
        ],
        review: [
          'Define when a licence may be terminated or revoked (for example non-payment or misuse) and how this works, given that the software cannot revoke a licence remotely.',
          'State what happens to data and backups after termination, and whether any refund applies.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to these terms',
        paragraphs: ['These terms may change. The current version is the one shown on this page.'],
        review: ['Set the effective date, how customers are told about changes, and whether changes apply to existing licences.'],
      },
      {
        id: 'law',
        title: 'Governing law and contact',
        paragraphs: ['Questions about these terms can be sent through the Support channels below.'],
        showContact: true,
        review: ['Name the governing law and the courts or arbitration that apply.'],
      },
    ],
  },
};
