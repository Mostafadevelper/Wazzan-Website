# Screenshots: audit and capture list

The site shows only genuine, unmodified captures of the Wazzan application. Nothing is mocked up.

## Audit of the four screenshots currently published

They were captured on 16 and 17 December from the `out/` folder of the application repository, before
later UI changes. Compared with the current `main` of the application (source diff, no build was run):

| File | Captured | What has changed in the application since |
|---|---|---|
| `dashboard-en.png`, `dashboard-ar.png` | 17 Dec, 00:33 | The dashboard header shows the application icon (or the business logo) instead of the dashboard glyph (commit `55ae7c0`). The sidebar logo area and the top bar were reworked afterwards (`58cbb67`). The banner and title-bar text were removed. |
| `login-en.jpg`, `login-ar.jpg` | 16 Dec, 23:57 | The password field now has a show/hide eye inside it (`163e172`). A "Forgot password?" link was added below the form (`6e0f807`). Password rules changed (`2c67e68`). |

**Verdict:** all four are outdated. They are still branded "Wazzan" and not misleading, so they stay on the
site as a temporary measure, but they must be replaced with captures of the latest build before launch.
Screens captured before the rename still say "ScalePro" (Settings, Weighing, Users & Roles, theme popover) and are not used.

## Capture rules

- Latest application build, product name "Wazzan" everywhere.
- 1440 x 900 window, PNG, light appearance unless the list says otherwise. Both English and Arabic where marked.
- Use a demo database with invented data only: no real customers, plates, drivers, prices or business names.
  An empty list makes a poor screenshot, so add a few demo records.
- Do not show a licence number, machine code, vendor key, recovery code or backup password.
- Do not edit the images (no retouching, cropping UI parts or adding annotations). Crop to the window only.
- Save to `public/screenshots/<name>-<en|ar>.png`, then register in `src/shared/constants/screenshots.ts`
  and add the text under `screenshots.items` in both `en.ts` and `ar.ts`.

## Required captures

| # | Priority | Screen | State to capture | EN | AR | Supports this site claim |
|---|---|---|---|---|---|---|
| 1 | Must (replaces) | Dashboard | Demo data: a few weighings, one pending, collections | yes | yes | Hero, overview |
| 2 | Must (replaces) | Sign-in | Empty form, eye button and "Forgot password?" visible | yes | yes | Roles, language switch |
| 3 | Must | Weighing | A vehicle selected, weighing mode chosen, weight entered | yes | yes | Single- and two-stage weighing |
| 4 | Must | Weighing | List of open weighings waiting for the second weight | yes | optional | Two-stage weighing |
| 5 | Must | Ticket | Ticket preview (current A4 design) with demo data | yes | yes | Weighing tickets |
| 6 | Must | Vehicles | List with several demo vehicles, owners and tare | yes | optional | Vehicle management |
| 7 | Must | Customers / Payments | A customer statement with unpaid amounts by age | yes | optional | Accounts and statements |
| 8 | Must | Reports | A report run with results (preview) | yes | optional | Reports and exports |
| 9 | Should | Users & Roles | Roles tab showing the four default roles | yes | optional | Roles and permissions |
| 10 | Should | Audit log | Entries visible, with the integrity check | yes | optional | Audit log |
| 11 | Should | Settings | Weighing rules (tare policy, two-stage limit, duplicate protection) | yes | optional | Configurable business rules |
| 12 | Should | Settings | Backup & restore with encryption set up (no password or recovery key visible) | yes | optional | Encrypted backup |
| 13 | Should | Settings | Licensing & activation with licence number and machine code hidden or removed by using a demo licence | yes | optional | Licensing |
| 14 | Nice | Appearance popover | Accent picker open (five colors) | yes | no | Themes |
| 15 | Nice | Dashboard in Dark appearance | Same data as #1 | yes | optional | Themes |

Items 1 to 8 are enough for a convincing gallery. Items 9 to 15 can follow.
