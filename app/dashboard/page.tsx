'use client';

import { useEffect } from 'react';
import { Typography, Paper, Card, CardContent, Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import DashboardLayout from '../../components/DashboardLayout';
import { useStore } from '../../store/useStore';
import { People as PeopleIcon, ShoppingBag as ProductIcon } from '@mui/icons-material';

export default function DashboardPage() {
  const { totalUsers, totalProducts, setUsers, setProducts } = useStore();

  useEffect(() => {
    const fetchTotals = async () => {
      try {
        const [uRes, pRes] = await Promise.all([
          fetch('https://dummyjson.com/users?limit=1'),
          fetch('https://dummyjson.com/products?limit=1')
        ]);
        const [uData, pData] = await Promise.all([uRes.json(), pRes.json()]);
        setUsers([], uData.total);
        setProducts([], pData.total);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTotals();
  }, [setUsers, setProducts]);

  return (
    <DashboardLayout>
      <Typography variant="h4" gutterBottom>
        Welcome to your Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ backgroundColor: '#e3f2fd' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <PeopleIcon color="primary" sx={{ fontSize: 40 }} />
                <Box>
                  <Typography variant="h6" color="textSecondary">Total Users</Typography>
                  <Typography variant="h4">{totalUsers}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ backgroundColor: '#f3e5f5' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <ProductIcon color="secondary" sx={{ fontSize: 40 }} />
                <Box>
                  <Typography variant="h6" color="textSecondary">Total Products</Typography>
                  <Typography variant="h4">{totalProducts}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
