import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  Alert,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { usersService } from '../../services/usersService';
import toast from 'react-hot-toast';

const UserForm = ({ open, onClose, user, onSubmit }) => {
  const [error, setError] = useState('');
  const isEdit = !!user;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      });
    } else {
      reset({
        name: '',
        email: '',
        password: '',
        role: 'user',
        status: 'active',
      });
    }
  }, [user, reset]);

  const createMutation = useMutation(usersService.createUser, {
    onSuccess: () => {
      toast.success('User created successfully');
      onSubmit();
    },
    onError: (error) => {
      setError(error.response?.data?.message || 'Failed to create user');
    },
  });

  const updateMutation = useMutation(
    (data) => usersService.updateUser(user._id, data),
    {
      onSuccess: () => {
        toast.success('User updated successfully');
        onSubmit();
      },
      onError: (error) => {
        setError(error.response?.data?.message || 'Failed to update user');
      },
    }
  );

  const onFormSubmit = (data) => {
    setError('');
    if (isEdit) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const handleClose = () => {
    setError('');
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {isEdit ? 'Edit User' : 'Create New User'}
      </DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Full Name"
              error={!!errors.name}
              helperText={errors.name?.message}
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
              })}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              error={!!errors.email}
              helperText={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />
          </Grid>
          {!isEdit && (
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                error={!!errors.password}
                helperText={errors.password?.message}
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
              />
            </Grid>
          )}
          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Role"
              defaultValue="user"
              {...register('role', { required: 'Role is required' })}
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="moderator">Moderator</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              select
              fullWidth
              label="Status"
              defaultValue="active"
              {...register('status', { required: 'Status is required' })}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
              <MenuItem value="suspended">Suspended</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleSubmit(onFormSubmit)}
          variant="contained"
          disabled={createMutation.isLoading || updateMutation.isLoading}
        >
          {createMutation.isLoading || updateMutation.isLoading
            ? 'Saving...'
            : isEdit
            ? 'Update'
            : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserForm;
