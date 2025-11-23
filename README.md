# Zx3 Multi-Agent Decision Assessment Tool

A Next.js web application that uses 6 specialized AI agents to assess decisions across a 3-dimensional ethical framework (Zx3 tensor cube).

## Features

- **Multi-Agent Analysis**: 6 specialized AI agents (Safety, Consent, Undo, Self, Other, System) independently evaluate decisions
- **27-Point Assessment**: 3×3×3 tensor cube covering Contexts (Self/Other/System) × Domains (Governance/Economy/Culture) × Criteria (Help/Consent/Undo)
- **Conflict Detection**: Automatic identification of agent disagreements with severity scoring
- **Veto Gates**: Two critical stopping rules that block harmful decisions
  - Gate A: Irreversible coercion (Consent=-1 AND Undo=-1)
  - Gate B: Harmful outcomes (Help=-1)
- **Interactive Visualization**: Click any cell to see all agent rationales
- **PDF Export**: Complete audit trail with all assessments and recommendations
- **Example Decisions**: Pre-loaded test cases for immediate exploration

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **AI**: Anthropic Claude API (claude-sonnet-4-20250514)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **PDF Generation**: jsPDF
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Anthropic API key ([get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Zx3_Gov
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
ANTHROPIC_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## How to Use

1. **Enter Decision Details**:
   - Provide a title, detailed description, stakeholders, and timeline
   - Or load one of the example decisions to test

2. **Run Assessment**:
   - Click "Run Multi-Agent Assessment"
   - 6 AI agents will independently evaluate your decision (30-60 seconds)

3. **Review Results**:
   - Check overall recommendation (APPROVED / REVIEW REQUIRED / BLOCKED)
   - Review veto gates and conflict analysis
   - Click any cell in the tensor grids to see detailed agent rationales

4. **Export Report**:
   - Download PDF with complete audit trail
   - Share with stakeholders for review

## Understanding the Zx3 Framework

### Three Dimensions

1. **Contexts (Rows)**:
   - **Self**: Individual stakeholder perspective
   - **Other**: Interpersonal/relational impacts
   - **System**: Institutional/societal effects

2. **Domains (Columns)**:
   - **Governance**: Rules, policies, power structures
   - **Economy**: Resources, value exchange, incentives
   - **Culture**: Norms, values, shared meaning

3. **Criteria (Depth)**:
   - **Help**: Is it beneficial? (+1), neutral (0), or harmful (-1)
   - **Consent**: Is it voluntary? (+1), ambiguous (0), or coerced (-1)
   - **Undo**: Is it reversible? (+1), partially (0), or irreversible (-1)

### Veto-First Approach

The framework prioritizes safety over optimization:
1. First, check Undo (reversibility)
2. Second, check Consent (autonomy)
3. Only then optimize Help (benefits)

### Agent Specializations

- **Safety Agent**: Focuses on risks and unintended consequences
- **Consent Agent**: Emphasizes autonomy and informed choice
- **Undo Agent**: Evaluates reversibility and lock-in
- **Self Agent**: Represents individual user perspective
- **Other Agent**: Represents interpersonal/team dynamics
- **System Agent**: Represents institutional/societal view

## Example Decisions Included

1. **Sentiment Analysis**: Adding AI analysis to user feedback without notification
2. **Facial Recognition**: Deploying biometric surveillance in public spaces
3. **Resume Screening**: Automated hiring decisions with no human review

## Deployment to Vercel

1. Push your code to GitHub

2. Connect to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variable: `ANTHROPIC_API_KEY`

3. Deploy!

## API Usage

### POST /api/assess

Accepts a decision object and returns complete assessment:

```typescript
// Request
{
  "title": "Decision title",
  "details": "Detailed description",
  "stakeholders": "Who is affected",
  "timeline": "When this happens"
}

// Response
{
  "decision": { /* input decision */ },
  "tensor": [ /* 27 cells with scores */ ],
  "vetos": [ /* triggered veto gates */ ],
  "conflicts": { "high": [], "medium": [] },
  "recommendation": "APPROVED" | "REVIEW REQUIRED" | "BLOCKED",
  "timestamp": "ISO date string",
  "agentAgreement": { /* statistics */ }
}
```

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a pull request.

## Support

For questions or issues, please open a GitHub issue or contact the maintainers.
