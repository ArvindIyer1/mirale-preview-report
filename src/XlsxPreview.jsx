import { useState } from 'react';
import { Box, Button } from '@mui/material';
import { getPreviewLimitMessage, getPreviewRows } from './reportPreview.js';

function getColumnLabel(columnNumber) {
  let label = '';
  let currentNumber = columnNumber;
  while (currentNumber > 0) {
    currentNumber -= 1;
    label = String.fromCharCode(65 + (currentNumber % 26)) + label;
    currentNumber = Math.floor(currentNumber / 26);
  }
  return label;
}

function useXlsxPreview(sheets) {
  const [activeSheetIndex, setActiveSheetIndex] = useState(0);
  const activeSheet = sheets?.[Math.min(activeSheetIndex, sheets.length - 1)];

  if (!activeSheet) return null;

  const { rows: visibleRows } = getPreviewRows(activeSheet.rows, 2);
  const { totalDataRows } = activeSheet;
  const previewLimitMessage = getPreviewLimitMessage(totalDataRows);

  return (
    <Box className='xlsx-preview-shell'>
      <Box className='xlsx-grid-scroll'>
        <table className='xlsx-grid' aria-label={`${activeSheet.name} spreadsheet preview`}>
          <colgroup>
            <col className='xlsx-row-number-column' />
            {activeSheet.columnWidths.map((width, columnIndex) => (
              <col key={columnIndex} style={{ width: `${Math.max(60, width * 8)}px` }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th className='xlsx-grid-corner' aria-label='Row and column headers' />
              {activeSheet.columnWidths.map((width, columnIndex) => (
                <th key={columnIndex} className='xlsx-column-heading'>{getColumnLabel(columnIndex + 1)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <th scope='row' className='xlsx-row-heading'>{rowIndex + 1}</th>
                {row.map((cell, columnIndex) => {
                  if (cell.hidden) return null;
                  return (
                    <td
                      key={columnIndex}
                      rowSpan={cell.rowSpan || 1}
                      colSpan={cell.columnSpan || 1}
                      style={cell.style}
                    >
                      {cell.value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
      {previewLimitMessage && (
        <Box role='status' className='xlsx-row-limit-message'>
          {previewLimitMessage}
        </Box>
      )}
      <Box component='nav' aria-label='Workbook sheets' className='xlsx-sheet-tabs'>
        {sheets.map((sheet, sheetIndex) => (
          <Button
            key={sheet.name}
            aria-current={sheetIndex === activeSheetIndex ? 'page' : undefined}
            className={`xlsx-sheet-tab ${sheetIndex === activeSheetIndex ? 'active' : ''}`}
            onClick={() => setActiveSheetIndex(sheetIndex)}
          >
            {sheet.name}
          </Button>
        ))}
      </Box>
    </Box>
  );
}

export default useXlsxPreview;
