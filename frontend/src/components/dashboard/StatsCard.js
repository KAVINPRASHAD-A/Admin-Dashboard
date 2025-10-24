import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
} from '@mui/material';
import {
  People as PeopleIcon,
  PersonAdd as PersonAddIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';

const iconMap = {
  users: PeopleIcon,
  active: CheckCircleIcon,
  new: PersonAddIcon,
  growth: TrendingUpIcon,
};

const colorMap = {
  primary: '#1976d2',
  success: '#2e7d32',
  info: '#0288d1',
  warning: '#ed6c02',
  error: '#d32f2f',
};

const StatsCard = ({ title, value, icon, color = 'primary' }) => {
  const IconComponent = iconMap[icon] || PeopleIcon;
  const iconColor = colorMap[color];

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography color="textSecondary" variant="overline">
              {title}
            </Typography>
            <Typography variant="h4" component="div">
              {value}
            </Typography>
          </Box>
          <Avatar
            sx={{
              backgroundColor: iconColor,
              height: 56,
              width: 56,
            }}
          >
            <IconComponent />
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
