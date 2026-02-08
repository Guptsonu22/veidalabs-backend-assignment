# Learn with Jiji Backend Service

This is a backend service for **Learn with Jiji**, an AI learning companion, built with Node.js, Express, and Supabase.

## Features
- **Ask Jiji Endpoint**: Receives user queries to fetch learning content.
- **Mock AI Integration**: Simulates AI responses for demonstration purposes.
- **Supabase Integration**: Connects to Supabase for database (queries, resources) and storage (mocked URLs).
- **Secure**: Uses environment variables and follows security best practices (RLS, Input Validation).

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Validation**: Zod
- **Language**: JavaScript (ES Modules)

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- A Supabase project (Free Tier is fine)

### Installation
1.  Clone the repository:
    ```bash
    git clone <your-repo-url>
    cd VeidaLabs
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables:
    - Copy `.env.example` to `.env`:
      ```bash
      cp .env.example .env
      ```
    - Fill in `SUPABASE_URL` and `SUPABASE_KEY` from your Supabase dashboard settings.

### Database Setup
1.  Go to your Supabase project's SQL Editor.
2.  Copy and run the contents of `supabase/schema.sql`.
    - This will create `profiles`, `queries`, and `resources` tables.
    - It sets up Row Level Security (RLS) policies.
    - It inserts sample data into the `resources` table.
3.  **Storage Setup**:
    -   In Supabase Dashboard > Storage, create a new bucket named `learning-content`.
    -   Upload file(s) (e.g., `rag-presentation.pptx`) if you want the sample links to work, or update the `resources` table with valid public URLs.
    -   Ensure the bucket is Public or set appropriate RLS policies (see schema.sql comments).

### Running the Server
Start the development server:
```bash
npm run dev
# or
node src/server.js
```
The server will start at `http://localhost:5000` (or the port specified in `.env`).

## API Endpoints

### POST /api/v1/ask-jiji

**Description**: Accepts a user query and returns an AI-generated answer along with relevant learning resources.

**Request Body**:
```json
{
  "query": "Explain RAG",
  "user_id": "optional-uuid-of-user"
}
```

**Response**:
```json
{
  "answer": "Retrieval-Augmented Generation (RAG) is a technique that...",
  "resources": [
    {
      "id": "uuid",
      "title": "Presentation on RAG",
      "type": "ppt",
      "url": "https://example.com/rag-presentation.pptx",
      "description": "PowerPoint Presentation..."
    }
  ]
}
```

## Security & Architecture
-   **Input Validation**: Zod ensures the query is valid before processing.
-   **RLS (Row Level Security)**:
    -   `queries` table: Users can only see their own queries.
    -   `resources` table: Publicly readable, but writable only by admins (simulated via strict policies).
-   **No Secrets**: All sensitive keys are stored in `.env`.

## Future Improvements
-   **Real AI Integration**: Replace the mock logic with OpenAI or Anthropic API calls.
-   **Vector Search**: Implement pgvector in Supabase for semantic search instead of simple keyword matching.
-   **Authentication Middleware**: Integrate Supabase Auth middleware to verify JWT tokens on protected routes.
