# Good Old Days by Jason's Kitchen

A trilingual catering storefront and staff workspace built with Next.js App Router, TypeScript and PostgreSQL. The storefront supports English, Tagalog and Kapampangan. Kitchen staff manage the menu, orders, stock and cash ledger in English.

## Run locally

Use Node.js 22 or later. Install the locked dependencies with `npm ci`, then run `npm run dev`. The storefront starts at [localhost:3000](http://localhost:3000). Without a database it uses the six starter dishes and WhatsApp checkout. A connected database enables tracked inquiries and the staff workspace.

## Kitchen database

1. Create a PostgreSQL database. Set `DATABASE_URL` in a local, gitignored `.env.local`. The setup connection needs permission to create the private `kitchen` schema. The production app uses a separate runtime connection described below.
2. For staff sign-in, create a separate gitignored file named `.env.kitchen-staff` with `KITCHEN_STAFF_EMAIL` and `KITCHEN_STAFF_PASSWORD`. Choose a unique password of at least 14 characters.
3. Run `node --env-file=.env.local --env-file=.env.kitchen-staff scripts/setup-kitchen.mjs` once. The script provisions that staff account and installs the schema, six dishes and starter ingredient names. Running it again for the same staff email rotates the password and revokes that account’s sessions. For schema or seed updates alone use `npm run kitchen:setup`.
4. Open **Staff workspace** in the website footer, or visit `/admin`. Staff can sign in from separate devices with the same hosted URL. Each device has its own eight-hour session.

For this computer’s local test, `.env.local` contains `KITCHEN_LOCAL_TEST_ACCESS=1`. Use a loopback database and bind the preview to loopback, for example `npm run dev -- --hostname 127.0.0.1`. Both `/admin` and `/admin/sign-in` open the dashboard directly. Remove this setting and restart to test staff authentication. Keep the test server private. The bypass is disabled on Netlify and Vercel.

On a dedicated sample database, set `KITCHEN_PROTOTYPE=1` during setup and on the host to enable one-button demo login. Visitors share the sample workspace and can change its records. Use a separate database for real customers.

## Daily operations

| Screen | Workflow |
| --- | --- |
| Overview | See inquiries awaiting a reply, upcoming service dates, seven-day order activity, popular dishes and ingredients to reorder. |
| Orders | Create or edit an order, update its status, maintain customer details and review its history. Website checkout saves an inquiry before offering WhatsApp follow-up. |
| Menu | Edit the dish photo, category, price and translations. Publish or hide dishes and set the ingredient quantity for one ordered unit. The six starter dishes have ingredient suggestions. Select **Use starter ingredients**, enter the kitchen’s actual quantities, add missing ingredients and save. |
| Ingredients | Choose a stock unit, reorder threshold and target. Record an opening count. Available stock is physical stock less confirmed and preparing reservations. When the reorder threshold is reached, **Buy** shows the quantity needed to reach the target after covering reservations. |
| Stock journal | A physical count replaces the balance at that point in the journal. A delivery adds stock. Correcting or deleting a manual entry recalculates the balance. Service entries are generated from completed orders. |
| Cash ledger | Record income and expenses in pesos, set the posting date and optionally link an order reference. Month-to-date totals show actual receipts, payments and net cash flow. Quotes are tracked independently. |

After checkout, customers receive a private tracking link. The tracking page refreshes every 15 seconds while visible and shows status history and the event date. Staff can copy the link from an order and use the stage filters in Orders.

Online checkout is a simulation. The payment page shows the test amount before approval and generates a printable demo receipt. Simulated payments stay separate from the cash ledger. Customer emails are captured as previews on the admin order. Publishing the site does not enable external email delivery or real charges.

From an order, staff can confirm service, start preparation, complete it, and record a deposit, final payment or customer refund. Linked expenses stay in the ledger. The order balance uses receipts less customer refunds. An ingredient opens its own stock counts, deliveries and recent movements. The overview links directly to missing recipes, initial counts and restock targets.

Use **Customize** in the workspace header for accent, table spacing and overview panels. Each register remembers its visible columns. On a dish, choose a library photo or upload a JPG, PNG or WebP up to 4 MB. Uploaded photos are resized, converted to WebP and stored in the kitchen database. Include media in database backups. Apply the updated runtime grants when upgrading an existing deployment.

All five registers support search, filters, sortable column headings and pagination. A version check prevents a stale editor on one device from overwriting a more recent change.

A confirmed or preparing order reserves its saved ingredient quantities. Completion records actual usage and releases the reservation in one transaction. Editing a completed order posts the difference. Cancelling a completed order reverses its recorded usage. Archiving a completed order retains historical usage and cash entries. Recipe quantities are captured when the order first enters service. Configure recipes before confirming orders so the stock figures reflect the food you prepare.

While the staff workspace is open it checks for new orders every ten seconds and catches up after reconnecting. It displays an in-app alert that links to the order. On supported browsers staff can also enable device notifications. Closed-browser push delivery would require a background push service.

## Publish on free plans

**Supabase PostgreSQL + Netlify** supports this app’s shared transactions, three storefront languages and authenticated server actions. The free plans have usage limits. Check the current allowances and backup policy before relying on them for everyday service. [Supabase pricing](https://supabase.com/pricing) · [Netlify pricing](https://www.netlify.com/pricing/)

1. Create a Supabase project and copy the PostgreSQL connection strings from **Connect**. Use the owner connection from a trusted workstation to run the setup script and provision staff. Keep `kitchen` private. Do not add it to the Data API’s exposed schemas.
2. Create a dedicated runtime PostgreSQL login through a trusted database administration session. Grant it schema usage, sequence usage and the table permissions in [runtime access](database/runtime-access.sql). Store the password in the hosting service’s secret settings. Use the transaction-pooler URL with TLS for the deployed `DATABASE_URL`. The application disables prepared statements for compatibility. [Supabase connection guide](https://supabase.com/docs/guides/database/connecting-to-postgres)
3. Import this repository into Netlify as a Next.js site. Use the project root, Node 22 or later, build command `npm run build` and the detected Next.js adapter. Add only the runtime `DATABASE_URL` to the intended deployment context. Use a separate test database for preview deployments that need staff access. [Netlify Next.js hosting](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
4. At the HTTPS site, sign in on two devices, send an inquiry, and check that both devices receive it. Set opening counts and recipe quantities before taking live orders. Schedule database exports and test restoring them to a separate database. The static `docs/index.html` preview illustrates the storefront and language controls. The staff and order workflows require the Next.js server.

## Project structure and checks

- `app/(storefront)` contains Home, Menu, About and Contact. `app/admin` contains staff routes, server actions and the authenticated alert feed.
- `components/admin` contains record editors and workspace controls. `lib/kitchen` contains validation, authentication, stock calculations, order transactions and table definitions.
- `database` and `scripts/setup-kitchen.mjs` install the schema and starter data. Production credentials stay outside source control.
- `lib/i18n/locales` holds the three customer-facing dictionaries. See the [translation review](docs/translation-review.md) for corrections and Kapampangan wording awaiting native-speaker review.
- Use `npm run test:translations`, `npm run lint` and `npm run build`. The build refreshes the static preview dictionary.
