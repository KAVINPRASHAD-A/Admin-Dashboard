import React from 'react';
import { Grid, Container, Typography, Box } from '@mui/material';
import { useQuery } from 'react-query';
import { dashboardService } from '../services/dashboardService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import StatsCard from '../components/dashboard/StatsCard';
import UserGrowthChart from '../components/dashboard/UserGrowthChart';
import ActivityChart from '../components/dashboard/ActivityChart';
import RecentUsers from '../components/dashboard/RecentUsers';
import SystemHealth from '../components/dashboard/SystemHealth';

const Dashboard = () => {
  const {
    data: dashboardData,
    isLoading,
    error,
  } = useQuery('dashboardStats', dashboardService.getDashboardStats, {
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (isLoading) return <LoadingSpinner message="Loading dashboard..." />;
  if (error) return <Typography color="error">Error loading dashboard data</Typography>;

  const { overview, charts, recentUsers } = dashboardData;

  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard Overview
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Welcome back! Here's what's happening with your application.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Users"
            value={overview.totalUsers}
            icon="users"
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Active Users"
            value={overview.activeUsers}
            icon="active"
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="New Users Today"
            value={overview.newUsersToday}
            icon="new"
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Growth Rate"
            value={`${overview.growthRate}%`}
            icon="growth"
            color="warning"
          />
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <UserGrowthChart data={charts.monthlyGrowth} />
        </Grid>
        <Grid item xs={12} md={4}>
          <SystemHealth />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <ActivityChart data={charts.activityData} />
        </Grid>
        <Grid item xs={12} md={4}>
          <RecentUsers users={recentUsers} />
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
