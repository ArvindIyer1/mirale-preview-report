# MirAIe PROFACTORY — Report Preview Before Download

A standalone React prototype demonstrating PDF and XLSX report preview and download workflows for MirAIe PROFACTORY.

<img width="1905" height="878" alt="Screenshot 2026-12-17 at 12 26 51 AM" src="https://github.com/user-attachments/assets/323100b5-9499-4613-a596-176867848497" />


## Project Overview

This project demonstrates a report preview experience that allows users to review report data before downloading it in PDF or XLSX format.

The prototype includes a preview dialog, report downloads, a 500-row preview limit, and support for multiple tables or sheets.

**Note:** This is a standalone prototype built using mock data. It is not integrated with the actual MirAIe PROFACTORY application and does not establish production API integration, permissions, data contracts, or exact parity with existing exports.

## Demo

- **Live Demo:** [https://mirale-preview-report.vercel.app/](https://mirale-preview-report.vercel.app/)
- **GitHub Repository:** [mirale-preview-report](https://github.com/ArvindIyer1/mirale-preview-report)

## Screenshots

### PDF Preview

The generated PDF is displayed directly in the preview dialog.

<img width="1916" height="878" alt="Screenshot 2026-12-17 at 12 27 27 AM" src="https://github.com/user-attachments/assets/e100c775-4cae-4145-aad1-1597bcdc964e" />



### XLSX Preview

Report data is displayed in a spreadsheet-style preview.
<img width="1911" height="877" alt="Screenshot 2026-12-17 at 12 27 54 AM" src="https://github.com/user-attachments/assets/a4edfdb3-2658-4d9c-9cb0-cc2a0bb68437" />


### Preview Download Workflow

Users can download the report directly from the preview interface.
<img width="1907" height="878" alt="Screenshot 2026-12-17 at 12 28 53 AM" src="https://github.com/user-attachments/assets/18e2e24d-b47d-4d88-98a6-e86d2e05b4c7" />



## Features

- PDF and XLSX format selection.
- Preview dialog before downloading.
- Embedded PDF preview.
- HTML table preview for report data.
- PDF and XLSX downloads.
- Direct Save / Export without opening the preview.
- Back and Download actions in the preview dialog.
- Loading, empty, and error feedback.
- 500-row preview limit applied independently to each table or sheet.
- Full dataset retained for downloads.
- Multi-table preview and export in source order.
- Preview hidden for Cumulative Energy Report and Operator Assignments while direct Save / Export remains available.

## Technology Stack

- React 17.0.2
- JavaScript and JSX
- Vite 5
- Material UI v5
- pdfmake
- `@mui/x-internal-exceljs-fork`
- file-saver
- notistack
- axios, lodash, and moment

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/ArvindIyer1/mirale-preview-report.git
cd mirale-preview-report
```

Install dependencies:

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Production Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Testing

Manual functional testing was performed using the Brave browser.

Test cases and recorded outcomes are documented in [TEST_CASES.md](TEST_CASES.md).

The verified functionality includes PDF and XLSX preview and download workflows, the 500-row preview limit, and multi-table ordering.

Build and lint checks completed successfully.

## Test Data

The application uses mock JSON data to demonstrate the report preview functionality.

A temporary 501-row dataset was used to verify the preview limit. The original demo dataset was restored after testing.

## Known Limitations

- The prototype uses mock data and is not connected to the production application.
- Only a sample Production Summary report is represented with actual sample data.

## Project Status

The standalone report preview prototype has been implemented and tested against the available mock data.
