'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Rating,
  Divider,
  Card,
  CardMedia,
  Chip,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import { ArrowBack as BackIcon } from '@mui/icons-material';
import DashboardLayout from '../../../components/DashboardLayout';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setMainImage(data.thumbnail);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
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

  if (!product) return null;

  return (
    <DashboardLayout>
      <Button
        startIcon={<BackIcon />}
        onClick={() => router.push('/products')}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      <Paper sx={{ p: { xs: 2, md: 4 } }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card variant="outlined" sx={{ p: 2, bgcolor: '#f9f9f9' }}>
              <CardMedia
                component="img"
                image={mainImage}
                alt={product.title}
                sx={{ width: '100%', height: 400, objectFit: 'contain' }}
              />
            </Card>
            <Box sx={{ mt: 2, display: 'flex', gap: 1, overflowX: 'auto', pb: 1 }}>
              {product.images?.map((img: string, idx: number) => (
                <Box
                  key={idx}
                  component="img"
                  src={img}
                  onClick={() => setMainImage(img)}
                  sx={{
                    width: 70,
                    height: 70,
                    objectFit: 'cover',
                    cursor: 'pointer',
                    border: mainImage === img ? '2px solid #1976d2' : '1px solid #ddd',
                    borderRadius: 1,
                  }}
                />
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="overline" color="text.secondary">
              {product.brand}
            </Typography>
            <Typography variant="h4" gutterBottom>
              {product.title}
            </Typography>
            <Box display="flex" alignItems="center" gap={2} mb={2}>
              <Rating value={product.rating} readOnly precision={0.5} />
              <Typography variant="body2" color="text.secondary">
                ({product.reviews?.length || 0} reviews)
              </Typography>
              <Chip 
                label={product.availabilityStatus} 
                color={product.stock > 0 ? 'success' : 'error'} 
                size="small" 
              />
            </Box>

            <Typography variant="h4" color="primary" sx={{ mb: 2 }}>
              ${product.price}
            </Typography>

            <Typography variant="body1" color="text.secondary" paragraph>
              {product.description}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>Specifications</Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 6 }}>
                <Typography variant="body2" color="text.secondary">Category</Typography>
                <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>{product.category}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="body2" color="text.secondary">Stock</Typography>
                <Typography variant="body1">{product.stock} units</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="body2" color="text.secondary">SKU</Typography>
                <Typography variant="body1">{product.sku}</Typography>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Typography variant="body2" color="text.secondary">Dimensions</Typography>
                <Typography variant="body1">
                  {product.dimensions?.width} x {product.dimensions?.height} x {product.dimensions?.depth} cm
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </DashboardLayout>
  );
}
