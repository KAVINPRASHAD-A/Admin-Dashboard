import React from 'react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  Box,
} from '@mui/material';

const RecentUsers = ({ users }) => {
  return (
    <Paper sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" gutterBottom>
        Recent Users
      </Typography>
      <List sx={{ width: '100%', maxHeight: 300, overflow: 'auto' }}>
        {users?.map((user) => (
          <ListItem key={user._id} alignItems="flex-start">
            <ListItemAvatar>
              <Avatar alt={user.name} src={user.avatar}>
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={user.name}
              secondary={
                <Box>
                  <Typography variant="body2" color="textSecondary">
                    {user.email}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    <Chip
                      label={user.role}
                      size="small"
                      color={user.role === 'admin' ? 'error' : 'default'}
                    />
                    <Chip
                      label={user.status}
                      size="small"
                      color={user.status === 'active' ? 'success' : 'default'}
                    />
                  </Box>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default RecentUsers;
