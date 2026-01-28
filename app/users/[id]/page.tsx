'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Divider,
  Button,
  CircularProgress,
  Chip,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { ArrowBack as BackIcon } from '@mui/icons-material';
import DashboardLayout from '../../../components/DashboardLayout';

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/users/${id}`);
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <Box display="flex" justifyContent="center" py={10}>
          <CircularProgress />
        </Box>
      </DashboardLayout>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout>
      <Button
        startIcon={<BackIcon />}
        onClick={() => router.push('/users')}
        sx={{ mb: 3 }}
      >
        Back to Users
      </Button>

      <Paper sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 3 }} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar
              src={user.image}
              sx={{ width: 150, height: 150, mb: 2, border: '4px solid #1976d2' }}
            />
            <Typography variant="h5" align="center">
              {user.firstName} {user.lastName}
            </Typography>
            <Chip label={user.role || 'User'} color="primary" sx={{ mt: 1 }} />
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            <Typography variant="h6" gutterBottom>Personal Information</Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography color="textSecondary">Email</Typography>
                <Typography variant="body1">{user.email}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography color="textSecondary">Phone</Typography>
                <Typography variant="body1">{user.phone}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography color="textSecondary">Gender</Typography>
                <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>{user.gender}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography color="textSecondary">Birth Date</Typography>
                <Typography variant="body1">{user.birthDate}</Typography>
              </Grid>
            </Grid>

            <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>Company Details</Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography color="textSecondary">Company Name</Typography>
                <Typography variant="body1">{user.company?.name}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography color="textSecondary">Department</Typography>
                <Typography variant="body1">{user.company?.department}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography color="textSecondary">Title</Typography>
                <Typography variant="body1">{user.company?.title}</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </DashboardLayout>
  );
}
