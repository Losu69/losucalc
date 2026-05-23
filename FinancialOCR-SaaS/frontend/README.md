# Financial OCR SaaS - Frontend

Modern Next.js 14 dashboard for AI-powered financial table OCR with:

## Features

- **Dashboard**: Overview and quick actions
- **Upload**: Drag-and-drop document upload with progress
- **Documents**: View all uploaded documents and their status
- **Extract**: Editable spreadsheet with extracted financial data
- **Export**: Download as Excel, PDF, PNG, or CSV
- **Dark Mode**: Premium dark/light theme switching
- **Responsive**: Mobile-friendly design

## Getting Started

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
npm run dev
# Server running at http://localhost:3000
```

### Build

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Data Grid**: AG Grid
- **API Client**: Axios
- **State**: Zustand
- **Animations**: Framer Motion
- **UI Icons**: Lucide React

## Environment Variables

Create `.env.local` from `.env.local.example`

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

## Project Structure

```
frontend/
├── src/
│   ├── pages/           # Next.js pages
│   ├── components/      # Reusable components
│   ├── services/        # API services
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   └── styles/          # Global styles
├── public/              # Static assets
├── tailwind.config.ts   # Tailwind configuration
└── next.config.js       # Next.js configuration
```

## Features in Detail

### Document Upload
- Drag-and-drop interface
- Progress indication
- Multi-file support
- File type validation

### Data Extraction
- Editable cells with real-time updates
- Confidence score display
- Validation error highlighting
- Multi-format export

### Export Options
- **Excel**: Formatted spreadsheet with styling
- **PDF**: Professional report layout
- **PNG**: Image export for sharing
- **CSV**: Plain text format

## Contributing

Please follow the existing code style and commit message conventions.

## License

Proprietary - All rights reserved
