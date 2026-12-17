# Vertex Data Solutions — Recruitment & Onboarding Workflow

Automated **Google Forms + Google Sheets** candidate registration and screening workflow for the AI Data Evaluation, Annotation & Research Workforce.

## Project Structure

- `apps-script/Code.gs` — Google Apps Script that builds the streamlined **16-question** Candidate Registration Form across **3 sections**, links it to a formatted Google Sheet (`Dashboard`, `Candidate Pipeline`, and `Form Responses 1`), and installs live submission triggers.
- `apps-script/appsscript.json` — Optional Apps Script manifest (V8 runtime, `Asia/Kolkata` timezone, OAuth scopes) for `clasp` deployments.
- `docs/Employee-Onboarding-and-Operations-Policy.md` — Formatted company onboarding & operations policy.
- `docs/Candidate-Registration-Form-Spec.md` — Streamlined 3-section, 16-question form specification and settings checklist.

## Setup or In-Place Update Instructions

1. Open your project in [Google Apps Script](https://script.google.com/).
2. Replace the contents of `Code.gs` with the updated `apps-script/Code.gs` and press `Ctrl+S` to save.
3. Choose which function to run in the toolbar dropdown:
   - **To update your existing Form & Sheet in place** (keeps your existing Form Published URL and Sheet URL): select **`updateExistingForm`** and click **Run**.
   - **To create a brand-new Form & Sheet from scratch**: select **`setupRecruitmentWorkflow`** and click **Run**.
4. Check the **Execution Log** for the Form Published URL, Form Edit URL, and Spreadsheet URL.

### Optional Configuration (`CONFIG` in `Code.gs`)

- `LIMIT_ONE_RESPONSE`: `true` requires Google sign-in (1 response per user); set `false` for open submissions without sign-in.
- `SEND_CANDIDATE_ACK_EMAIL`: Set `true` to email the confirmation message to each candidate automatically.
- `NOTIFY_HR_EMAIL`: Add an email address to receive instant alerts on every submission.

## What Gets Created / Updated

### 1. Google Form (`Vertex Data Solutions — Candidate Registration Form`)
- **3 compact sections, 16 essential questions** matching `docs/Candidate-Registration-Form-Spec.md`
- **Single email prompt** (Question 3 only; built-in duplicate collector disabled)
- Input validation for **Mobile Number**, **Email Address**, and **Age** (`18–99`)
- Mentions **Vertex Data Solutions** in the title, description, declaration, and confirmation message

### 2. Google Sheet (`Vertex Data Solutions — Candidate Registrations`)
- **`Dashboard` tab**: Live counts of total applicants, auto-screening readiness, review statuses, start availability, and daily hours.
- **`Candidate Pipeline` tab**: Auto-populated on every submission with a `VDS-XXXX` Candidate ID, **Auto-Screening** (`Ready for Review` vs `Needs Check`), color-coded **Review Status** dropdown (`New`, `Shortlisted`, `Assessment Sent`, `Onboarding`, `Hired`, `On Hold`, `Rejected`), and reviewer columns.
- **`Form responses 1` tab**: Raw untouched Google Forms log.

