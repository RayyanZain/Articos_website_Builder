# Articos Website

A Next.js website for Articos with waitlist functionality, email notifications, and analytics integration.

## Environment Setup

### Required Environment Variables

This project requires several environment variables to function properly. Copy `.env.example` to `.env` and configure the values:

```bash
cp .env.example .env
```

#### SendGrid Configuration (Required for Build & Deploy)
- `SENDGRID_API_KEY`: Your SendGrid API key (starts with `SG.`)
- `FROM_EMAIL`: Verified sender email address from SendGrid
- `FROM_NAME`: Optional sender name (defaults to "Articos")
- `ADMIN_EMAIL`: Email to receive waitlist notifications (optional)

#### PostHog Analytics (Required for Build & Deploy)
- `NEXT_PUBLIC_POSTHOG_KEY`: Your PostHog project key
- `NEXT_PUBLIC_POSTHOG_HOST`: PostHog host URL (e.g., https://us.i.posthog.com)

#### Google Sheets Integration (Optional)
- `GOOGLE_SHEETS_ID`: Google Sheet ID for storing waitlist data
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Service account email for Google Sheets API
- `GOOGLE_PRIVATE_KEY`: Private key from service account JSON (keep quotes and \n characters)

### GitHub Actions Environment Variables

For automated deployment via GitHub Actions, set these in your repository:

#### GitHub Secrets
- `SENDGRID_API_KEY`: Your SendGrid API key
- `NEXT_PUBLIC_POSTHOG_KEY`: Your PostHog project key
- `FIREBASE_TOKEN`: Firebase CLI token for deployment

#### GitHub Variables
- `NEXT_PUBLIC_POSTHOG_HOST`: PostHog host URL

### Firebase Functions/Secrets

For production deployment, configure these as Firebase secrets:

#### Sensitive (Firebase Secrets)
```bash
firebase functions:secrets:set SENDGRID_API_KEY
firebase functions:secrets:set GOOGLE_PRIVATE_KEY
firebase functions:secrets:set GOOGLE_SERVICE_ACCOUNT_EMAIL
```

#### Non-sensitive (Firebase Config)
```bash
firebase functions:config:set app.from_email="your-email@domain.com"
firebase functions:config:set app.from_name="Articos"
firebase functions:config:set app.admin_email="admin@domain.com"
firebase functions:config:set app.google_sheets_id="your-sheet-id"
firebase functions:config:set posthog.key="your-posthog-key"
firebase functions:config:set posthog.host="https://us.i.posthog.com"
```

## Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

**Note**: The build process requires `SENDGRID_API_KEY` and `NEXT_PUBLIC_POSTHOG_KEY` to be set in your environment variables.

-------test change-----