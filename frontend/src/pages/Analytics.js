import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  MenuItem,
  DatePicker,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';
import { useQuery } from 'react-query';
import { dashboardService } from '../services/dashboardService';
import dayjs from 'dayjs';
import AnalyticsChart from '../components/dashboard/AnalyticsChart';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Analytics = () => {
  const [startDate, setStartDate] = useState(dayjs().subtract(30, 'day'));
  const [endDate, setEndDate] = useState(dayjs());
  const [period, setPeriod] = useState('daily');

  const {
    data: analyticsData,
    isLoading,
    error,
  } = useQuery(
    ['analytics', startDate.format('YYYY-MM-DD'), endDate.format('YYYY-MM-DD'), period],
    () =>
      dashboardService.getAnalytics({
        startDate: startDate.format('YYYY-MM-DD'),
        endDate: endDate.format('YYYY-MM-DD'),
        period,
      }),
    {
      keepPreviousData: true,
    }
  );

  if (isLoading) return <LoadingSpinner message="Loading analytics..." />;
  if (error) return <Typography color="error">Error loading analytics data</Typography>;

  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Analytics Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Analyze user behavior and system performance over time.
        </Typography>
      </Box>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <MuiDatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => setStartDate(newValue)}
                renderInput={(params) => <TextField fullWidth {...params} />}
              />
            </LocalizationProvider>
          </Grid>
          <Grid item xs={12} md={3}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <MuiDatePicker
                label="End Date"
                value={endDate}
                onChange={(newValue) => setEndDate(newValue)}
                renderInput={(params) => <TextField fullWidth {...params} />}
              />
            </LocalizationProvider>
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              select
              fullWidth
              label="Period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <MenuItem value="daily">Daily</MenuItem>
              <MenuItem value="weekly">Weekly</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <AnalyticsChart data={analyticsData?.analytics || []} />
        </Grid>
      </Grid>
    </Container>
  );
};

export default Analytics;
