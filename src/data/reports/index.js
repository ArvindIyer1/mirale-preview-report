import cumulativeEnergy from './cumulativeEnergy.json';
import operatorAssignments from './operatorAssignments.json';
import productionSummary from './productionSummary.json';
import shiftSummary from './shiftSummary.json';

export const REPORT_TITLE = productionSummary.reportTitle;

export const reportData = {
  [REPORT_TITLE]: [
    {
      title: productionSummary.title,
      columns: productionSummary.columns,
      rows: productionSummary.rows,
    },
    shiftSummary,
  ],
  [cumulativeEnergy.title]: [cumulativeEnergy],
  [operatorAssignments.title]: [operatorAssignments],
};
