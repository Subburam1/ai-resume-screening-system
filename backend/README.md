# AI Resume Screening Backend

## Setup

1. Copy `.env.example` to `.env` and update values if needed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend:
   ```bash
   npm run dev
   ```

## API

### `POST /analyze`

Form-data fields:
- `resume`: file (`.pdf`, `.doc`, `.docx` accepted by frontend)
- `jobDescription`: string

Returns JSON:
- `matchScore`
- `matchedSkills`
- `missingSkills`
- `suggestions`

### `GET /health`
Returns service status.
