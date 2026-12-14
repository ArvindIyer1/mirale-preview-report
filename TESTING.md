# Report Preview Testing Record

## Test basis

The user reports manually testing the current application and finding its normal functionality working. The specific browser, steps, and per-case results were not provided. PASS statuses below for normal preview, download, and navigation flows reflect that user-reported confirmation; they are not independently observed results.

No automated test files or test script were found in the project. The build and lint commands were run for this record and are reported separately below.

## Test cases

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
- **Status:** PASS (user-reported; not independently observed)

### TC-03 — Download from preview

- **Scenario:** Download the report from the preview dialog.
- **Steps performed:** User reports manual testing of normal report preview functionality; whether each format and downloaded file was checked was not specified.
- **Expected result:** The report downloads in the selected format, matching the previewed artifact.
- **Actual result:** User reports normal functionality worked correctly; format-specific download and file comparison results were not provided.
- **Status:** PASS (user-reported; not independently observed)

### TC-04 — Direct Save / Export

- **Scenario:** Export a report directly from the export dialog without opening Preview.
- **Steps performed:** User reports manual testing of normal application functionality; the exact direct-export steps were not provided.
- **Expected result:** The selected report downloads in the chosen format without opening the preview dialog.
- **Actual result:** User reports normal functionality worked correctly; direct-export details were not provided separately.
- **Status:** PASS (user-reported; not independently observed)

### TC-05 — Back navigation

- **Scenario:** Use Back in the preview dialog.
- **Steps performed:** User reports manual testing of normal report preview functionality; the exact navigation sequence was not provided.
- **Expected result:** The preview closes and returns to the export dialog.
- **Actual result:** User reports normal functionality worked correctly; Back was not separately described.
- **Status:** PASS (user-reported; not independently observed)

### TC-06 — Loading state

- **Scenario:** Observe the dialog while report preview generation is in progress.
- **Steps performed:** No loading-state-specific manual test was reported.
- **Expected result:** A loading indicator and message appear until generation completes.
- **Actual result:** NOT TESTED. The source contains a loading indicator, but its behavior was not exercised for this record.
- **Status:** NOT TESTED

### TC-07 — Empty data state

- **Scenario:** Preview a report with no rows.
- **Steps performed:** No empty-data scenario was reported; current sample reports contain data.
- **Expected result:** The preview presents the empty-data message without breaking the dialog.
- **Actual result:** NOT TESTED. No empty report fixture or manual result was provided.
- **Status:** NOT TESTED

### TC-08 — Error handling

- **Scenario:** Cause PDF or XLSX generation to fail and observe the user-facing error.
- **Steps performed:** No forced generation failure or error-state test was reported.
- **Expected result:** An error message is displayed and an error notification is shown.
- **Actual result:** NOT TESTED. Error handling exists in the source, but no failure was induced.
- **Status:** NOT TESTED

### TC-09 — 500-row preview limit

- **Scenario:** Preview a report containing more than 500 rows.
- **Steps performed:** No dataset above 500 rows was used in the reported manual testing.
- **Expected result:** The preview is limited to the first 500 rows where the HTML preview limit applies.
- **Actual result:** NOT TESTED. Current JSON sample data is smaller, and source inspection found no explicit 500-row limit in the current preview implementation.
- **Status:** NOT TESTED

### TC-10 — Exact 500-row cap message

- **Scenario:** Check the message shown when a preview is capped at 500 rows.
- **Steps performed:** No capped dataset or message check was reported.
- **Expected result:** The exact cap message is shown with the correct row counts.
- **Actual result:** NOT TESTED. No 500-row cap message was found in the current source, and there is no manual result to confirm its wording.
- **Status:** NOT TESTED

### TC-11 — Downloading the full dataset

- **Scenario:** Compare a preview capped above 500 rows with its downloaded report.
- **Steps performed:** No dataset over 500 rows or downloaded-file comparison was reported.
- **Expected result:** The preview may be limited, while the downloaded report contains all rows.
- **Actual result:** NOT TESTED. The sample datasets do not establish behavior for more than 500 rows.
- **Status:** NOT TESTED

### TC-12 — Multi-table report ordering

- **Scenario:** Verify the Production Summary and Shift Summary tables/sheets appear in the expected order.
- **Steps performed:** No ordering-specific manual check was reported.
- **Expected result:** Production Summary appears before Shift Summary in the preview and XLSX workbook.
- **Actual result:** NOT TESTED manually. Source inspection shows this order in the report data, but that does not establish the rendered result.
- **Status:** NOT TESTED

### TC-13 — Excluded report types

- **Scenario:** Select Cumulative Energy Report and Operator Assignments.
- **Steps performed:** No excluded-report-specific manual check was reported.
- **Expected result:** Preview is hidden for both report types while direct Save / Export remains available.
- **Actual result:** NOT TESTED manually. Source inspection contains the preview exclusion rule; runtime behavior was not separately confirmed.
- **Status:** NOT TESTED

### TC-14 — Preview and download data consistency

- **Scenario:** Compare the previewed report contents with the downloaded file for the selected format.
- **Steps performed:** The user reports normal functionality worked; no file-by-file content comparison was described.
- **Expected result:** Preview and download contain the same prepared report data.
- **Actual result:** NOT TESTED. No comparison evidence was supplied.
- **Status:** NOT TESTED

### TC-15 — Blob URL cleanup

- **Scenario:** Close a PDF preview and verify its object URL is released.
- **Steps performed:** No URL lifecycle inspection or cleanup-specific manual test was reported.
- **Expected result:** The PDF Blob URL is revoked when no longer needed.
- **Actual result:** NOT TESTED at runtime. The source contains `URL.revokeObjectURL()` cleanup paths, but they were not exercised or observed.
- **Status:** NOT TESTED

### TC-16 — Close dialog during PDF generation

- **Scenario:** Close the preview dialog before PDF generation completes.
- **Steps performed:** No close-during-generation test was reported.
- **Expected result:** The stale generation does not update the closed preview, and any created Blob URL is revoked.
- **Actual result:** NOT TESTED. Source contains a generation identifier and stale-result cleanup, but no runtime result was reported.
- **Status:** NOT TESTED

## Automated checks

- **Automated test suite:** None found; `package.json` does not define a test script.
- **`npm run build`:** PASS. Vite completed the production build. It emitted warnings about `eval` in the ExcelJS fork and a JavaScript bundle larger than 500 kB.
- **`npm run lint`:** PASS. ESLint completed without reported errors.

## Implementation limitations

This is a standalone demonstration using mock report data stored in local JSON files. It is not integrated with the production MirAIe PROFACTORY application or its data source. Its current fixtures do not establish behavior for large datasets, production data contracts, or every report type in the production system.

## Results needing confirmation

The user-reported PASS results above have no per-case step log. The loading, empty, and error states; row-cap behavior and exact message; full-dataset download; multi-table ordering; excluded-report behavior; preview/download content equality; Blob URL cleanup; and closing during PDF generation still need direct verification. The current source also has no explicit 500-row cap or cap message.
