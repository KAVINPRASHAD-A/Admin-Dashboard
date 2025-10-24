import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';

const Settings = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Settings
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Configure system settings and preferences.
        </Typography>
      </Box>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          System Settings
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Settings functionality will be implemented here.
        </Typography>
      </Paper>
    </Container>
  );
};

export default Settings;
