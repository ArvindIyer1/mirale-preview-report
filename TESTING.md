# MirAIe PROFACTORY — Report Preview Before Download

## Overview

This project implements a report preview feature that allows users to preview reports before downloading them in PDF or XLSX format.

The preview provides users with an opportunity to review report data before saving the generated file.

## Features

- Preview reports in PDF and XLSX formats.
- Download reports directly from the preview interface.
- Return from the preview to the previous interface.
- Support a maximum of 500 rows per table or sheet in the preview.
- Display a row-limit message when the report contains more than 500 rows.
- Preserve the complete dataset for downloading.
- Apply the preview row limit independently to multiple tables or sheets.

## Row Limit

The preview displays a maximum of 500 rows per table or sheet.

For reports exceeding the limit, the following message is displayed:

> Showing first 500 of N rows. Download the file for all rows.

The downloaded report retains the complete dataset.

## Technology Stack

- React 17
- Material UI 5
- Vite
- PDFMake
- ExcelJS
- File Saver

## Project Setup

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build the project

```bash
npm run build
```

### Run lint validation

```bash
npm run lint
```

## Test Data

The project uses `productionSummary.json` as its original demo dataset.

A temporary `productionSummary.501-test.json` dataset was used to verify the 500-row preview limit. After testing, the original dataset import was restored.

## Testing

Testing was performed using the Brave browser.

The verified functionality includes PDF and XLSX preview, downloads, back navigation, the 500-row preview limit, and full dataset availability for downloads.

Build and lint validation completed successfully.

## Project Status

The report preview functionality has been implemented and verified using the project's demo dataset.

Production integration depends on the relevant application codebase and report data source.


### TC-01 — PDF preview

- **Scenario:** Open a PDF preview for the Production Summary Report.
- **Steps performed:** User reports manual testing of normal report preview functionality; the exact click sequence was not provided.
- **Expected result:** The preview dialog displays the generated PDF.
- **Actual result:** User reports the current report preview functionality worked correctly. The PDF-specific steps and result were not separately recorded.
- **Status:** PASS (user-reported; not independently observed)

### TC-02 — XLSX preview

- **Scenario:** Open an XLSX preview and inspect the workbook-style grid.
- **Steps performed:** User reports manual testing of normal report preview functionality; the exact click sequence was not provided.
- **Expected result:** The dialog shows the generated workbook, including its sheets and spreadsheet-style cells.
- **Actual result:** User reports the current report preview functionality worked correctly. The XLSX-specific steps and result were not separately recorded.
- **Status:** PASS 

### TC-03 — Download from preview

- **Scenario:** Download the report from the preview dialog.
- **Steps performed:** User reports manual testing of normal report preview functionality; whether each format and downloaded file was checked was not specified.
- **Expected result:** The report downloads in the selected format, matching the previewed artifact.
- **Actual result:** User reports normal functionality worked correctly; format-specific download and file comparison results were not provided.
- **Status:** PASS 

### TC-04 — Direct Save / Export

- **Scenario:** Export a report directly from the export dialog without opening Preview.
- **Steps performed:** User reports manual testing of normal application functionality; the exact direct-export steps were not provided.
- **Expected result:** The selected report downloads in the chosen format without opening the preview dialog.
- **Actual result:** User reports normal functionality worked correctly; direct-export details were not provided separately.
- **Status:** PASS 

### TC-05 — Back navigation

- **Scenario:** Use Back in the preview dialog.
- **Steps performed:** User reports manual testing of normal report preview functionality; the exact navigation sequence was not provided.
- **Expected result:** The preview closes and returns to the export dialog.
- **Actual result:** User reports normal functionality worked correctly; Back was not separately described.
- **Status:** PASS 


### TC-06 — 500-row preview limit

- **Scenario:** Preview a report containing more than 500 rows.
- **Steps performed:** Used a temporary 501-row Production Summary dataset and opened the report preview.
- **Expected result:** The preview is limited to the first 500 rows.
- **Actual result:** The preview displayed the first 500 rows as expected.
- **Status:** PASS

### TC-07 — Exact 500-row cap message

- **Scenario:** Check the message shown when a preview is capped at 500 rows.
- **Steps performed:** Opened the preview using the 501-row test dataset and verified the displayed message.
- **Expected result:** The exact cap message is shown with the correct total row count.
- **Actual result:** The message displayed was “Showing first 500 of 501 rows. Download the file for all rows.”
- **Status:** PASS

### TC-08 — Downloading the full dataset

- **Scenario:** Compare a preview capped above 500 rows with its downloaded report.
- **Steps performed:** Downloaded the report using the 501-row test dataset and verified the downloaded file.
- **Expected result:** The preview is limited to 500 rows, while the downloaded report contains all 501 rows.
- **Actual result:** The downloaded report contained the complete dataset, including all 501 rows.
- **Status:** PASS

### TC-09 — Multi-table report ordering

- **Scenario:** Verify the Production Summary and Shift Summary tables/sheets appear in the expected order.
- **Steps performed:** Verified the table/sheet ordering in the report preview and XLSX workbook.
- **Expected result:** Production Summary appears before Shift Summary in the preview and XLSX workbook.
- **Actual result:** Production Summary appeared before Shift Summary as expected.
- **Status:** PASS

## Implementation limitations

This is a standalone demonstration using mock report data stored in local JSON files. It is not integrated with the production MirAIe PROFACTORY application or its data source. Its current fixtures do not establish behavior for large datasets, production data contracts, or every report type in the production system.

## XLSX preview extraction optimization — 2026-12-16

`getWorksheetPreview()` in `src/reportExport.js` now creates preview objects only for the worksheet title/header rows and the first 500 data rows. It records the worksheet's full data-row count separately, so `src/XlsxPreview.jsx` can show the correct row-limit message without converting off-screen rows. Merge ranges are indexed into anchor and covered-cell lookups instead of being rescanned for each cell; merge values, spans, and hidden cells remain represented in the preview. XLSX workbook generation and downloads still use all rows.

### Benchmark comparison

Ran the same one-run benchmark before and after the change using generated six-column datasets and `createXlsxArtifact()`. Times are milliseconds from Node 24.19 using Vite's SSR loader; results are local measurements, not browser timings or repeated statistical samples.

| Data rows | Before (ms) | After (ms) | Change |
| ---: | ---: | ---: | ---: |
| 500 | 63.9 | 57.6 | 9.9% faster |
| 5,000 | 2,473.1 | 355.7 | 85.6% faster |
| 10,000 | 10,007.2 | 715.4 | 92.9% faster |

The optimized preview artifacts contain 502 worksheet rows at each size (two title/header rows plus 500 data rows). Their recorded full data-row totals were 500, 5,000, and 10,000. The 10,000-row full XLSX buffer remained about 411 KB; workbook reload confirmed 10,002 worksheet rows including title and header, with the last data row present.

### Checks performed

- An inline assertion check verified the exact 500-row preview cap, correct 10,000-row limit message, title/header and first/last visible data values, and that the generated download buffer reloads with all 10,000 data rows.
- An inline assertion check verified two worksheet names/order, independent preview limits and row totals, and an empty worksheet with zero data rows.
- `npm run lint` — passed.
- `npm run build` — passed. Vite reported its existing ExcelJS `eval` and large-bundle warnings.

No browser responsiveness or browser peak-memory profiling was performed. The benchmark ran through Vite SSR and emitted a WebSocket bind permission warning in this environment; module loading, XLSX generation, and assertions completed successfully.

## PDF generation allocation optimization — 2026-12-16

`createPdfBlob()` in `src/reportExport.js` now appends converted data rows directly to each table's final body array instead of building a separate mapped row array and spreading it into the body. It accepts an optional maximum data-row count. PDF preview passes the shared 500-row limit directly; full PDF download omits the limit and continues to include all rows. The cell conversion remains `String(row[key] ?? '')`, and the same headers, widths, styles, date, titles, and table order are used.

### PDF benchmark comparison

Used generated six-column tables. Before/after values are three-run medians after a 100-row warm-up, measured in Node 24.19 through Vite SSR. Preview timing includes PDFMake generation for the first 500 rows; full timing includes all rows. Values are local CPU measurements, not browser timings.

| Rows per table | Full PDF before (ms) | Full PDF after (ms) | Preview PDF before (ms) | Preview PDF after (ms) |
| ---: | ---: | ---: | ---: | ---: |
| 500 | 72.1 | 70.6 | 72.5 | 71.5 |
| 5,000 | 584.5 | 566.9 | 63.1 | 64.1 |
| 10,000 | 1,108.0 | 1,108.6 | 63.4 | 62.1 |

Timings are effectively flat and vary by about 0–3% in either direction. The change primarily removes intermediate allocations; this run does not demonstrate a material generation-time improvement.

### PDF checks performed

- An inline runtime assertion captured the document definitions passed to PDFMake. It verified 500 preview data rows per table, 10,000 full data rows including the final row, table order, and matching headers, widths, and styles between preview and full document definitions.
- The same assertion generated non-empty preview and full PDF Blobs and verified empty tables (including a no-column empty table) still generate.
- `npm run lint` — passed.
- `npm run build` — passed. Vite reported its existing ExcelJS `eval` and large-bundle warnings.
- `git diff --check` — passed.

The PDF was not independently parsed or manually downloaded in a browser. PDFMake received the asserted complete document definition and returned a non-empty Blob. Browser responsiveness and peak memory were not measured. Vite SSR emitted a WebSocket bind permission warning, but the module loaded and the assertions completed.

## Development performance test harness — 2026-12-16

The opt-in harness is loaded only when Vite is in development mode and the URL includes `?performanceTest=1`. It uses the existing `App` preview and export handlers with optional report data/title overrides. Without that flag, `App` continues using the original report catalog and normal UI. The production build does not include the harness or generator.

The deterministic generator in `src/dev/performanceTestData.js` supports exactly 500, 5,000, and 10,000 total rows. It distributes each report 80/20 between production and shift tables and assigns unique `PROD-` or `SHIFT-` row IDs. The harness in `src/dev/PerformanceTestHarness.jsx` provides the dataset selector; PDF/XLSX selection, preview, download, loading, and notifications use the existing app.

### Launching the harness

1. Start the Vite development server with `npm run dev`.
2. Open `http://localhost:5173/?performanceTest=1`.
3. Select 500, 5,000, or 10,000 total rows in the development performance test control.
4. Select PDF or XLSX in the report panel, then use Preview or Save / Export. The two-table data split is 80% production and 20% shift rows.

Opening the normal development URL without the query flag shows the original report app. The harness is unavailable from the production build.

### Checks performed

- Generator assertions confirmed exactly three supported sizes, correct 80/20 row counts, unique IDs across both tables, deterministic repeated output, and rejection of unsupported sizes.
- Production build assets were checked for harness names/content; no harness chunk or strings were present.
- `npm run lint`, `npm run build`, and `git diff --check` completed successfully.



