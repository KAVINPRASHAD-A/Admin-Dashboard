import React from 'react';
import {
  Paper,
  Typography,
  Box,
  LinearProgress,
  Chip,
} from '@mui/material';
import { useQuery } from 'react-query';
import { dashboardService } from '../../services/dashboardService';

const SystemHealth = () => {
  const { data: healthData, isLoading } = useQuery(
    'systemHealth',
    dashboardService.getSystemHealth,
    {
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  );

  if (isLoading) {
    return (
      <Paper sx={{ p: 3, height: 400 }}>
        <Typography variant="h6" gutterBottom>
          System Health
        </Typography>
        <Typography>Loading...</Typography>
      </Paper>
    );
  }

  const getStatusColor = (value, thresholds) => {
    if (value > thresholds.high) return 'error';
    if (value > thresholds.medium) return 'warning';
    return 'success';
  };

  const { system, database, api } = healthData || {};

  return (
    <Paper sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" gutterBottom>
        System Health
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" gutterBottom>
          Memory Usage
        </Typography>
        <LinearProgress
          variant="determinate"
          value={(system?.memory.used / system?.memory.total) * 100}
          color={getStatusColor(
            (system?.memory.used / system?.memory.total) * 100,
            { high: 80, medium: 60 }
          )}
        />
        <Typography variant="caption" color="textSecondary">
          {system?.memory.used}MB / {system?.memory.total}MB
        </Typography>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" gutterBottom>
          CPU Usage
        </Typography>
        <LinearProgress
          variant="determinate"
          value={system?.cpu || 0}
          color={getStatusColor(system?.cpu || 0, { high: 80, medium: 60 })}
        />
        <Typography variant="caption" color="textSecondary">
          {system?.cpu}%
        </Typography>
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" gutterBottom>
          Database Status
        </Typography>
        <Chip
          label={database?.status || 'Unknown'}
          color={database?.status === 'connected' ? 'success' : 'error'}
          size="small"
        />
      </Box>

      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" gutterBottom>
          API Performance
        </Typography>
        <Typography variant="caption" color="textSecondary" display="block">
          Requests/min: {api?.requestsPerMinute}
        </Typography>
        <Typography variant="caption" color="textSecondary" display="block">
          Avg Response: {api?.averageResponseTime}ms
        </Typography>
        <Typography variant="caption" color="textSecondary" display="block">
          Error Rate: {api?.errorRate}%
        </Typography>
      </Box>

      <Box>
        <Typography variant="body2" gutterBottom>
          Uptime
        </Typography>
        <Typography variant="caption" color="textSecondary">
          {Math.floor((system?.uptime || 0) / 3600)} hours
        </Typography>
      </Box>
    </Paper>
  );
};

export default SystemHealth;
