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

