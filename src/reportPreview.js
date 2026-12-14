export const MAX_PREVIEW_ROWS = 500;

export function getPreviewRows(rows, precedingRows = 0) {
  return {
    rows: rows.slice(0, MAX_PREVIEW_ROWS + precedingRows),
    totalDataRows: Math.max(0, rows.length - precedingRows),
  };
}

export function getPreviewLimitMessage(totalDataRows) {
  return totalDataRows > MAX_PREVIEW_ROWS
    ? `Showing first 500 of ${totalDataRows} rows. Download the file for all rows.`
    : null;
}

export function createPreviewTables(tables) {
  return tables.map((table) => ({
    ...table,
    rows: getPreviewRows(table.rows).rows,
  }));
}
