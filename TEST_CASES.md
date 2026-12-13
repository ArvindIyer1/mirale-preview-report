# Test cases

Manual scenarios below have not been executed unless marked otherwise. Automated test suite: none is configured in `package.json`.

| Test case ID | Test scenario | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- |
| TC-01 | Open Preview with PDF selected | Preview dialog opens, shows the HTML report tables and an embedded PDF preview after loading | Not yet executed | Not yet executed |
| TC-02 | Open Preview with XLSX selected | Preview dialog opens and shows the HTML report tables without an embedded PDF | Not yet executed | Not yet executed |
| TC-03 | Download PDF from the preview dialog | PDF download contains all prepared report tables and rows | Not yet executed | Not yet executed |
| TC-04 | Download XLSX from the preview dialog | XLSX workbook contains all prepared report tables and rows, in source order | Not yet executed | Not yet executed |
| TC-05 | Use Save / Export without preview | Selected format downloads directly without opening the preview dialog | Not yet executed | Not yet executed |
| TC-06 | Select Cumulative Energy Report | Preview action is hidden; Save / Export remains available | Not yet executed | Not yet executed |
| TC-07 | Select Operator Assignments | Preview action is hidden; Save / Export remains available | Not yet executed | Not yet executed |
| TC-08 | Preview a table with more than 500 rows | Preview shows the first 500 rows and the message “Showing first 500 of N rows. Download the file for all rows.” with the actual row count substituted; download retains all rows | Not yet executed | Not yet executed |
| TC-09 | Preview a report whose tables contain no rows | Empty state is shown | Not yet executed | Not yet executed |
| TC-10 | Cause report preview generation to fail | In-dialog error state and error notification are shown | Not yet executed | Not yet executed |
| TC-11 | Close a PDF preview and reopen a preview | Previous preview state is cleared and its object URL is released | Not yet executed | Not yet executed |
| TC-12 | Build the project | Vite completes a production build | `npm run build` completed successfully; warnings reported for bundled `eval` use and chunk size | Passed |
