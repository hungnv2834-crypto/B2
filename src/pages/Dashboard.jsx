import React, { useEffect, useState } from 'react';
import { 
  Typography, 
  Grid, 
  Paper, 
  Box, 
  CircularProgress 
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({ users: 0, products: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [usersRes, productsRes] = await Promise.all([
          axios.get('https://fakestoreapi.com/users'),
          axios.get('https://fakestoreapi.com/products')
        ]);
        
        setStats({
          users: usersRes.data.length,
          products: productsRes.data.length
        });
      } catch (err) {
        setError('Failed to load dashboard statistics.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" variant="h6">
        {error}
      </Typography>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              bgcolor: 'primary.light',
              color: 'primary.contrastText'
            }}
          >
            <Box>
              <Typography variant="h6">Total Users</Typography>
              <Typography variant="h3">{stats.users}</Typography>
            </Box>
            <PeopleIcon sx={{ fontSize: 60, opacity: 0.7 }} />
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Paper 
            elevation={3} 
            sx={{ 
              p: 3, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              bgcolor: 'secondary.light',
              color: 'secondary.contrastText'
            }}
          >
            <Box>
              <Typography variant="h6">Total Products</Typography>
              <Typography variant="h3">{stats.products}</Typography>
            </Box>
            <ShoppingCartIcon sx={{ fontSize: 60, opacity: 0.7 }} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
