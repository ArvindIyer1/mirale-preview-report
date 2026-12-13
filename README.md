# MirAIe PROFACTORY Report Preview Before Download

## Project overview

This standalone prototype demonstrates report preview and export for a production summary report.

**Important:** This project uses mock data and is not integrated with the actual MirAIe PROFACTORY application. It does not establish production permissions, data contracts, or exact parity with existing exports.

## Technology stack

- React 17.0.2 and React DOM 17.0.2
- JavaScript and JSX, with Vite 5
- Material UI v5
- pdfmake for PDF generation
- `@mui/x-internal-exceljs-fork` for XLSX generation
- file-saver for downloads
- notistack for error notifications
- Existing package dependencies also include axios, lodash, and moment

## Features implemented

- PDF and XLSX format selection
- Preview dialog with HTML tables for report data
- Embedded PDF preview for PDF format
- PDF and XLSX downloads from the prepared report data
- Direct Save / Export without opening preview
- Back and Download actions in the preview dialog
- Loading, empty, and error feedback
- HTML and embedded PDF previews limited to the first 500 rows per table, with the full row count shown when capped
- Multi-table preview and export in source order
- Preview hidden for Cumulative Energy Report and Operator Assignments while direct Save / Export remains available
- Object URL cleanup when PDF previews are replaced or closed

## Installation

Install the dependencies declared in `package.json`:

```sh
npm install
```

## Run locally

```sh
npm run dev
```

Open the local URL printed by Vite in your browser.

## Build

```sh
npm run build
```

## Testing instructions

There is no automated test suite configured in `package.json`. To verify the prototype manually, follow the cases in [TEST_CASES.md](./TEST_CASES.md). For a production environment, also verify browser PDF embedding and downloaded files in the target browsers.

## Known limitations

- The report data and report choices are mock data; no production API or application integration is included.
- Only a sample production summary report is represented. The other report options are mock placeholders used to demonstrate that preview is excluded while direct export remains available.
- The preview row cap is applied independently to each table. Downloads contain every prepared row.
- Browser behavior for embedded PDF viewing depends on the browser's built-in PDF support.
- Production authorization behavior and exact parity with the existing application's export output cannot be established without its codebase and data source.
