import React from 'react';
import {
  Paper,
  Typography,
  Box,
} from '@mui/material';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const AnalyticsChart = ({ data }) => {
  return (
    <Paper sx={{ p: 3, minHeight: 500 }}>
      <Typography variant="h6" gutterBottom>
        Analytics Overview
      </Typography>
      <Box sx={{ width: '100%', height: 400 }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="newUsers" fill="#1976d2" name="New Users" />
            <Bar dataKey="activeUsers" fill="#2e7d32" name="Active Users" />
            <Line
              type="monotone"
              dataKey="sessions"
              stroke="#ed6c02"
              name="Sessions"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="pageViews"
              stroke="#9c27b0"
              name="Page Views"
              strokeWidth={2}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};

export default AnalyticsChart;
