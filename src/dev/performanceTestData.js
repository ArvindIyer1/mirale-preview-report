export const PERFORMANCE_DATASET_SIZES = [500, 5000, 10000];

const productionLines = Array.from({ length: 12 }, (_, index) => `Line ${String(index + 1).padStart(2, '0')}`);
const products = ['Control Panel A1', 'Smart Sensor S4', 'Motor Drive M2', 'Gateway Unit G5', 'Power Module P8'];
const shifts = ['Morning', 'Evening', 'Night'];
const supervisors = ['A. Kumar', 'R. Sharma', 'M. Patel', 'S. Iyer', 'N. Das', 'P. Shah'];

function formatRowId(prefix, index) {
  return `${prefix}-${String(index + 1).padStart(6, '0')}`;
}

function getDate(dayOffset) {
  return new Date(Date.UTC(2025, 0, 1 + dayOffset)).toISOString().slice(0, 10);
}

export function createPerformanceTestReport(totalRows) {
  if (!PERFORMANCE_DATASET_SIZES.includes(totalRows)) {
    throw new RangeError(`Unsupported performance test size: ${totalRows}`);
  }

  const productionRowCount = totalRows * 0.8;
  const shiftRowCount = totalRows - productionRowCount;
  const title = `Performance Test Report — ${totalRows.toLocaleString()} Rows`;

  return {
    title,
    tables: [
      {
        title: 'Production Performance',
        columns: [
          { header: 'Record ID', key: 'recordId', width: 18 },
          { header: 'Production Date', key: 'date', width: 18 },
          { header: 'Production Line', key: 'line', width: 20 },
          { header: 'Product', key: 'product', width: 24 },
          { header: 'Planned Units', key: 'plannedUnits', width: 16 },
          { header: 'Actual Units', key: 'actualUnits', width: 16 },
          { header: 'Efficiency (%)', key: 'efficiency', width: 16 },
          { header: 'Status', key: 'status', width: 16 },
        ],
        rows: Array.from({ length: productionRowCount }, (_, index) => {
          const plannedUnits = 600 + ((index * 37) % 1400);
          const actualUnits = plannedUnits + ((index * 17) % 181) - 90;

          return {
            recordId: formatRowId('PROD', index),
            date: getDate(Math.floor(index / productionLines.length)),
            line: productionLines[index % productionLines.length],
            product: products[index % products.length],
            plannedUnits,
            actualUnits,
            efficiency: Number(((actualUnits / plannedUnits) * 100).toFixed(1)),
            status: actualUnits >= plannedUnits ? 'On target' : 'Below plan',
          };
        }),
      },
      {
        title: 'Shift Performance',
        columns: [
          { header: 'Record ID', key: 'recordId', width: 18 },
          { header: 'Shift Date', key: 'date', width: 18 },
          { header: 'Shift', key: 'shift', width: 16 },
          { header: 'Supervisor', key: 'supervisor', width: 20 },
          { header: 'Completed Units', key: 'completedUnits', width: 20 },
          { header: 'Downtime (min)', key: 'downtimeMinutes', width: 18 },
          { header: 'Quality Rate (%)', key: 'qualityRate', width: 20 },
        ],
        rows: Array.from({ length: shiftRowCount }, (_, index) => ({
          recordId: formatRowId('SHIFT', index),
          date: getDate(Math.floor(index / shifts.length)),
          shift: shifts[index % shifts.length],
          supervisor: supervisors[index % supervisors.length],
          completedUnits: 900 + ((index * 43) % 1800),
          downtimeMinutes: (index * 13) % 46,
          qualityRate: Number((96 + ((index % 40) / 10)).toFixed(1)),
        })),
      },
    ],
  };
}
