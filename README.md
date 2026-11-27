# OASYS Timesheet Automation
Scheduled Monday–Friday at 11 AM IST (05:30 UTC). GitHub may delay scheduled runs.

## Setup
1. Extract ZIP and open folder in VS Code.
2. Run `npm install` to install dependencies and generate package-lock.json.
3. Copy `.env.example` to `.env` for local use. Run `npm start` to preview.
4. Upload project (including hidden .github folder, excluding .env and node_modules) to a private GitHub repository.
5. Settings > Secrets and variables > Actions: add PMS_USERNAME and PMS_PASSWORD. Rotate the previously exposed password.
6. Actions > OASYS Daily Timesheet Automation > Run workflow to preview.

Preview is the default. No API calls are made. Live submission requires repository variable DRY_RUN=false (or local .env setting). Enable only after verifying company permission, actual completed work or approved draft support, holiday/leave checks, duplicate checks and API business response validation. The current API call creates entries and draft support is unknown. Do not rerun partial submissions without reconciling existing entries. HTTP success alone does not prove business success. The API and cloud connectivity have not been tested. No lockfile is bundled; after generating and committing one, replace npm install in the workflow with npm ci.
