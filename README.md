# LegalMitra – AI Legal Document Identifier

A Next.js web application that helps users identify and understand legal documents like loan agreements, land papers, and business registrations using AI.

## Features

- 🤖 AI-powered document analysis (OpenAI GPT-3.5-turbo)
- 📄 Support for multiple document types (Loan, Land, Business, Government, Other)
- 🌐 Bilingual summaries (Hindi + English)
- ⚠️ Risk assessment with visual score
- 🔗 Government resource links
- 📊 Dashboard with analytics
- 💡 Legal tips and guidance
- 🎨 Modern, responsive UI with TailwindCSS

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- (Optional) OpenAI API key for real AI analysis

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables (optional):**
   
   Create a `.env.local` file in the root directory:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   > **Note:** If you don't provide an API key, the app will use mock data and still work perfectly for demos!

## Running the Application

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## How to Use

1. Paste your legal document text into the textarea
2. Click "Analyze Document"
3. View the analysis results including:
   - Document type identification
   - Bilingual summary (Hindi + English)
   - Key clauses
   - Risk points
   - Risk score (0-100)
   - Government resource links
4. Check the dashboard sidebar for overall statistics
5. Read the legal tip at the bottom for guidance

## Project Structure

```
legalmitra/
├── pages/
│   ├── index.js          # Main application page
│   ├── api/
│   │   └── analyze.js    # API route for document analysis
│   └── _app.js           # Next.js app wrapper
├── styles/
│   └── globals.css       # Global styles with Tailwind
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## Technology Stack

- **Next.js 14** - React framework with API routes
- **React 18** - UI library
- **TailwindCSS 3** - Utility-first CSS framework
- **OpenAI API** - GPT-3.5-turbo for document analysis
- **PostCSS & Autoprefixer** - CSS processing

## API Route

The `/api/analyze` endpoint accepts POST requests with:
```json
{
  "text": "document text here"
}
```

Returns JSON with:
```json
{
  "document_type": "Loan Agreement",
  "summary_hindi": "...",
  "summary_english": "...",
  "key_clauses": ["..."],
  "risk_points": ["..."],
  "risk_score": "65",
  "gov_links": [{"title": "...", "url": "..."}],
  "legal_tip": "..."
}
```

## Mock Mode

If no OpenAI API key is provided, the app automatically uses intelligent mock data that:
- Detects document type from keywords
- Generates realistic risk scores
- Provides sample summaries and clauses
- Works perfectly for demos and testing

## License

MIT

## Support

For issues or questions, please open an issue on the repository.





