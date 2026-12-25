import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Stack,
  TextField,
  InputAdornment,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  Alert,
  Snackbar,
  Skeleton,
  Paper,
  Chip,
  Tooltip,
  IconButton,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import TableRowsRoundedIcon from '@mui/icons-material/TableRowsRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import Navbar from './components/Navbar';
import RestaurantCard from './components/RestaurantCard';
import RestaurantTable from './components/RestaurantTable';
import RestaurantFormDialog from './components/RestaurantFormDialog';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';
import {
  fetchRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from './services/restaurantService';

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [allCuisines, setAllCuisines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [viewMode, setViewMode] = useState('cards');

  const [formOpen, setFormOpen] = useState(false);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const showToast = useCallback((message, severity = 'success') => {
    setToast({ open: true, message, severity });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadRestaurants = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchRestaurants({
        search: debouncedSearch,
        cuisine: selectedCuisine,
      });
      setRestaurants(data);

      // Update known cuisine options when viewing unfiltered list
      if (!debouncedSearch.trim() && selectedCuisine === 'All') {
        const cuisines = Array.from(
          new Set(data.map((r) => r.cuisine).filter(Boolean))
        ).sort();
        setAllCuisines(cuisines);
      }
    } catch (err) {
      setError(err.message || 'Failed to load restaurants from the server.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, selectedCuisine]);

  useEffect(() => {
    loadRestaurants();
  }, [loadRestaurants]);

  const cuisineOptions = useMemo(() => ['All', ...allCuisines], [allCuisines]);

  const handleOpenAdd = () => {
    setEditingRestaurant(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (restaurant) => {
    setEditingRestaurant(restaurant);
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingRestaurant(null);
  };

  const handleSaveRestaurant = async (payload) => {
    setSubmitting(true);
    try {
      if (editingRestaurant) {
        await updateRestaurant(editingRestaurant.id, payload);
        showToast(`Updated "${payload.name}" successfully.`);
      } else {
        await createRestaurant(payload);
        showToast(`Added "${payload.name}" to the directory.`);
      }
      handleCloseForm();
      await loadRestaurants();
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteRestaurant(deleteTarget.id);
      showToast(`Deleted "${deleteTarget.name}".`);
      setDeleteTarget(null);
      await loadRestaurants();
    } catch (err) {
      showToast(err.message || 'Failed to delete restaurant.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const hasFilters = Boolean(searchInput.trim()) || selectedCuisine !== 'All';

  const handleClearFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setSelectedCuisine('All');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <Navbar onAddClick={handleOpenAdd} />

      <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 5 }, flexGrow: 1 }}>
        {/* Header section */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'flex-end' }}
          spacing={2}
          mb={3.5}
        >
          <Box>
            <Typography variant="h4" color="text.primary" gutterBottom sx={{ fontSize: { xs: '1.7rem', sm: '2.15rem' } }}>
              Discover &amp; Manage Restaurants
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Add, update, search, and remove restaurant listings backed by PostgreSQL and Sequelize.
            </Typography>
          </Box>
          <Chip
            label={`${restaurants.length} ${restaurants.length === 1 ? 'listing' : 'listings'}`}
            color="secondary"
            variant="outlined"
            sx={{ borderRadius: 2, px: 0.5 }}
          />
        </Stack>

        {/* Toolbar */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3.5,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems={{ xs: 'stretch', sm: 'center' }}
          >
            <TextField
              placeholder="Search by name, address, contact, or cuisine..."
              size="small"
              fullWidth
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              select
              size="small"
              label="Cuisine"
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              sx={{ minWidth: { xs: '100%', sm: 170 } }}
            >
              {cuisineOptions.map((cuisine) => (
                <MenuItem key={cuisine} value={cuisine}>
                  {cuisine}
                </MenuItem>
              ))}
            </TextField>

            <Stack direction="row" spacing={1} justifyContent="flex-end" alignItems="center">
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                size="small"
                onChange={(_e, next) => next && setViewMode(next)}
                aria-label="Layout view"
              >
                <ToggleButton value="cards" aria-label="Card view">
                  <GridViewRoundedIcon fontSize="small" />
                </ToggleButton>
                <ToggleButton value="table" aria-label="Table view">
                  <TableRowsRoundedIcon fontSize="small" />
                </ToggleButton>
              </ToggleButtonGroup>

              <Tooltip title="Refresh listings">
                <IconButton
                  onClick={loadRestaurants}
                  disabled={loading}
                  aria-label="Refresh restaurants"
                  sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}
                >
                  <RefreshRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>

        {/* Error state */}
        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3 }}
            action={
              <Button color="inherit" size="small" onClick={loadRestaurants}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {/* Loading state */}
        {loading ? (
          <Grid container spacing={2.5}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item}>
                <Paper
                  elevation={0}
                  sx={{ p: 2.5, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}
                >
                  <Stack direction="row" justifyContent="space-between" mb={2}>
                    <Skeleton variant="rounded" width={80} height={24} />
                    <Skeleton variant="rounded" width={48} height={24} />
                  </Stack>
                  <Skeleton variant="text" height={32} width="75%" sx={{ mb: 1 }} />
                  <Skeleton variant="text" height={20} width="100%" />
                  <Skeleton variant="text" height={20} width="65%" sx={{ mb: 2 }} />
                  <Skeleton variant="text" height={20} width="85%" />
                  <Skeleton variant="text" height={20} width="55%" />
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : restaurants.length === 0 ? (
          /* Empty state */
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, sm: 7 },
              textAlign: 'center',
              borderRadius: 4,
              border: '1px dashed',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: 'rgba(180, 83, 9, 0.1)',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <StorefrontOutlinedIcon fontSize="large" />
            </Box>
            <Typography variant="h6" gutterBottom>
              {hasFilters ? 'No matching restaurants found' : 'No restaurants listed yet'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420, mx: 'auto', mb: 3 }}>
              {hasFilters
                ? 'Try adjusting your search query or clearing the cuisine filter.'
                : 'Get started by adding your first restaurant with its address and contact details.'}
            </Typography>
            {hasFilters ? (
              <Button variant="outlined" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            ) : (
              <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={handleOpenAdd}>
                Add First Restaurant
              </Button>
            )}
          </Paper>
        ) : viewMode === 'cards' ? (
          <Grid container spacing={2.5}>
            {restaurants.map((restaurant) => (
              <Grid item xs={12} sm={6} md={4} key={restaurant.id}>
                <RestaurantCard
                  restaurant={restaurant}
                  onEdit={handleOpenEdit}
                  onDelete={(target) => setDeleteTarget(target)}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <RestaurantTable
            restaurants={restaurants}
            onEdit={handleOpenEdit}
            onDelete={(target) => setDeleteTarget(target)}
          />
        )}
      </Container>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 2.5,
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
          mt: 'auto',
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems="center"
            spacing={1}
          >
            <Typography variant="caption" color="text.secondary">
              TableCraft &mdash; Restaurant Listing Platform
            </Typography>
            <Typography variant="caption" color="text.secondary">
              React + Material-UI + Axios &bull; Node.js + Express + Sequelize + PostgreSQL
            </Typography>
          </Stack>
        </Container>
      </Box>

      {/* Add / Edit Dialog */}
      <RestaurantFormDialog
        open={formOpen}
        restaurant={editingRestaurant}
        onClose={handleCloseForm}
        onSubmit={handleSaveRestaurant}
        submitting={submitting}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={Boolean(deleteTarget)}
        restaurant={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        deleting={deleting}
      />

      {/* Toast Feedback */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{ width: '100%', borderRadius: 2 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;
