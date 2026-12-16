import { useMemo, useState } from 'react';
import { Box, Container, FormControl, InputLabel, MenuItem, Paper, Select, Typography } from '@mui/material';
import App from '../App.jsx';
import { createPerformanceTestReport, PERFORMANCE_DATASET_SIZES } from './performanceTestData.js';

function PerformanceTestHarness() {
  const [datasetSize, setDatasetSize] = useState(PERFORMANCE_DATASET_SIZES[0]);
  const testReport = useMemo(() => createPerformanceTestReport(datasetSize), [datasetSize]);
  const testReportCatalog = useMemo(() => ({
    [testReport.title]: testReport.tables,
  }), [testReport]);

  return (
    <Box>
      <Container maxWidth='lg' sx={{ pt: 2 }}>
        <Paper elevation={0} sx={{ p: 2, border: '1px solid #E5EAF2', borderRadius: 2 }}>
          <Typography component='h1' variant='subtitle1' sx={{ mb: 1, color: '#111827', fontWeight: 700 }}>
            Development performance test
          </Typography>
          <FormControl size='small' sx={{ minWidth: { xs: '100%', sm: 240 } }}>
            <InputLabel id='performance-dataset-size-label'>Total dataset rows</InputLabel>
            <Select
              labelId='performance-dataset-size-label'
              id='performance-dataset-size'
              value={datasetSize}
              label='Total dataset rows'
              onChange={(event) => setDatasetSize(Number(event.target.value))}
            >
              {PERFORMANCE_DATASET_SIZES.map((size) => (
                <MenuItem key={size} value={size}>{size.toLocaleString()} rows</MenuItem>
              ))}
            </Select>
          </FormControl>
          <Typography component='p' variant='body2' sx={{ mt: 1, mb: 0, color: '#64748B' }}>
            Rows are split 80/20 between production and shift tables. Select PDF or XLSX in the report panel below.
          </Typography>
        </Paper>
      </Container>
      <App
        key={datasetSize}
        reportDataOverride={testReportCatalog}
        reportTitleOverride={testReport.title}
      />
    </Box>
  );
}

export default PerformanceTestHarness;
