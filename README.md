# n8n SEO Metadata Agent

This project is a complete SEO solution combining an **n8n AI agent** with a **React frontend**.

## Project Structure

- **`frontend/`**: A React application (Vite) that provides a user interface to input URLs and keywords. It displays current metadata and generates AI-optimized suggestions.
- **`n8n/`**: Contains the n8n workflow JSON file (`seo-agent-assignment.json`).

## Setup Instructions

### 1. n8n Workflow

1.  Import the `n8n/seo-agent-assignment.json` file into your n8n instance.
2.  Activate the workflow.
3.  Note the webhook URL (e.g., `https://your-n8n-instance/webhook-test/seo-metadata-agent`).

### 2. Frontend

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Update the `vite.config.js` proxy target if your n8n instance URL differs from the default:
    ```javascript
    // vite.config.js
    proxy: {
      '/webhook-test': {
        target: 'YOUR_N8N_INSTANCE_URL',
        // ...
      }
    }
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```

## Features

- **Analyze Current Metadata**: Fetches and displays the title and description of the target URL.
- **AI Recommendations**: Generates 3 optimized variations of titles and descriptions.
- **One-Click Copy**: Easily copy suggestions to your clipboard.
- **Professional UI**: Clean, responsive interface.
