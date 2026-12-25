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
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import TableRowsRoundedIcon from '@mui/icons-material/TableRowsRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import LocalDiningRoundedIcon from '@mui/icons-material/LocalDiningRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import SortRoundedIcon from '@mui/icons-material/SortRounded';
import Navbar from './components/Navbar';
import RestaurantCard from './components/RestaurantCard';
import RestaurantTable from './components/RestaurantTable';
import RestaurantFormDialog from './components/RestaurantFormDialog';
import RestaurantDetailDialog from './components/RestaurantDetailDialog';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';
import {
  fetchRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from './services/restaurantService';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'rating_desc', label: 'Highest Rated' },
  { value: 'name_asc', label: 'Name (A – Z)' },
  { value: 'name_desc', label: 'Name (Z – A)' },
];

function StatCard({ icon, label, value, accent }) {
  return (
    <Paper
      elevation={0}
      sx={{
        px: 2.25,
        py: 1.75,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'rgba(255, 255, 255, 0.9)',
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: accent.bg,
          color: accent.color,
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="h6" sx={{ lineHeight: 1.1, fontSize: '1.25rem' }}>
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
          {label}
        </Typography>
      </Box>
    </Paper>
  );
}

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [allCuisines, setAllCuisines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('cards');

  const [detailRestaurant, setDetailRestaurant] = useState(null);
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

  const sortedRestaurants = useMemo(() => {
    const copy = [...restaurants];
    switch (sortBy) {
      case 'rating_desc':
        return copy.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
      case 'name_asc':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case 'name_desc':
        return copy.sort((a, b) => b.name.localeCompare(a.name));
      case 'newest':
      default:
        return copy;
    }
  }, [restaurants, sortBy]);

  const stats = useMemo(() => {
    const rated = restaurants
      .map((r) => (r.rating !== null && r.rating !== undefined && r.rating !== '' ? Number(r.rating) : null))
      .filter((v) => v !== null && !Number.isNaN(v));
    const avg = rated.length > 0 ? rated.reduce((sum, v) => sum + v, 0) / rated.length : null;
    return {
      total: restaurants.length,
      cuisines: allCuisines.length,
      avgRating: avg !== null ? avg.toFixed(1) : '—',
    };
  }, [restaurants, allCuisines]);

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
      if (payload.cuisine) {
        setAllCuisines((prev) =>
          prev.includes(payload.cuisine) ? prev : [...prev, payload.cuisine].sort()
        );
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
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <Navbar onAddClick={handleOpenAdd} />

      {/* Subtle Warm Hero Band */}
      <Box
        sx={{
          background:
            'linear-gradient(180deg, rgba(255, 247, 237, 0.9) 0%, rgba(248, 250, 252, 0) 100%)',
          borderBottom: '1px solid',
          borderColor: 'rgba(226, 232, 240, 0.7)',
          pt: { xs: 3.5, sm: 5 },
          pb: { xs: 3, sm: 4 },
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'flex-end' }}
            spacing={3}
          >
            <Box sx={{ maxWidth: 560 }}>
              <Typography
                variant="h4"
                color="text.primary"
                gutterBottom
                sx={{ fontSize: { xs: '1.8rem', sm: '2.35rem' } }}
              >
                Your Restaurant Directory
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                Browse local dining spots, keep contact details up to date, and curate your
                collection in one place.
              </Typography>
            </Box>

            <Grid container spacing={1.5} sx={{ width: { xs: '100%', md: 'auto' } }}>
              <Grid item xs={4} md="auto">
                <StatCard
                  icon={<StorefrontOutlinedIcon fontSize="small" />}
                  label={hasFilters ? 'Showing' : 'Restaurants'}
                  value={stats.total}
                  accent={{ bg: 'rgba(180, 83, 9, 0.12)', color: '#B45309' }}
                />
              </Grid>
              <Grid item xs={4} md="auto">
                <StatCard
                  icon={<LocalDiningRoundedIcon fontSize="small" />}
                  label="Cuisines"
                  value={stats.cuisines}
                  accent={{ bg: 'rgba(30, 41, 59, 0.08)', color: '#1E293B' }}
                />
              </Grid>
              <Grid item xs={4} md="auto">
                <StatCard
                  icon={<StarRoundedIcon fontSize="small" />}
                  label="Avg Rating"
                  value={stats.avgRating}
                  accent={{ bg: 'rgba(245, 158, 11, 0.16)', color: '#D97706' }}
                />
              </Grid>
            </Grid>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 4 }, flexGrow: 1 }}>
        {/* Toolbar */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 2,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={1.5}
            alignItems={{ xs: 'stretch', md: 'center' }}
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
                endAdornment: searchInput ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      aria-label="Clear search"
                      onClick={() => {
                        setSearchInput('');
                        setDebouncedSearch('');
                      }}
                    >
                      <CloseRoundedIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              }}
            />

            <Stack direction="row" spacing={1.25} alignItems="center">
              <TextField
                select
                size="small"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                sx={{ minWidth: { xs: '100%', sm: 168 }, flexGrow: 1 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SortRoundedIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              >
                {SORT_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>

              <ToggleButtonGroup
                value={viewMode}
                exclusive
                size="small"
                onChange={(_e, next) => next && setViewMode(next)}
                aria-label="Layout view"
                sx={{ flexShrink: 0 }}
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

        {/* Quick Cuisine Filter Chips */}
        {cuisineOptions.length > 1 && (
          <Stack
            direction="row"
            spacing={1}
            sx={{
              mb: 3,
              overflowX: 'auto',
              pb: 0.5,
              '&::-webkit-scrollbar': { height: 5 },
              '&::-webkit-scrollbar-thumb': { bgcolor: '#CBD5E1', borderRadius: 3 },
            }}
          >
            {cuisineOptions.map((cuisine) => {
              const active = selectedCuisine === cuisine;
              return (
                <Chip
                  key={cuisine}
                  label={cuisine}
                  clickable
                  size="small"
                  color={active ? 'primary' : 'default'}
                  variant={active ? 'filled' : 'outlined'}
                  onClick={() => setSelectedCuisine(cuisine)}
                  sx={{
                    borderRadius: 2,
                    flexShrink: 0,
                    bgcolor: active ? undefined : 'background.paper',
                    borderColor: active ? undefined : 'divider',
                  }}
                />
              );
            })}
          </Stack>
        )}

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
                  sx={{
                    overflow: 'hidden',
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Skeleton variant="rectangular" height={5} />
                  <Box sx={{ p: 2.5 }}>
                    <Stack direction="row" justifyContent="space-between" mb={2}>
                      <Skeleton variant="circular" width={40} height={40} />
                      <Skeleton variant="rounded" width={52} height={24} />
                    </Stack>
                    <Skeleton variant="text" height={32} width="75%" sx={{ mb: 1 }} />
                    <Skeleton variant="text" height={20} width="100%" />
                    <Skeleton variant="text" height={20} width="65%" sx={{ mb: 2 }} />
                    <Skeleton variant="text" height={20} width="85%" />
                    <Skeleton variant="text" height={20} width="55%" />
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : sortedRestaurants.length === 0 ? (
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
              <RestaurantRoundedIcon fontSize="large" />
            </Box>
            <Typography variant="h6" gutterBottom>
              {hasFilters ? 'No matching restaurants found' : 'No restaurants listed yet'}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: 420, mx: 'auto', mb: 3 }}
            >
              {hasFilters
                ? 'Try adjusting your search query or selecting a different cuisine.'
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
            {sortedRestaurants.map((restaurant) => (
              <Grid item xs={12} sm={6} md={4} key={restaurant.id}>
                <RestaurantCard
                  restaurant={restaurant}
                  onSelect={(item) => setDetailRestaurant(item)}
                  onEdit={handleOpenEdit}
                  onDelete={(target) => setDeleteTarget(target)}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <RestaurantTable
            restaurants={sortedRestaurants}
            onSelect={(item) => setDetailRestaurant(item)}
            onEdit={handleOpenEdit}
            onDelete={(target) => setDeleteTarget(target)}
          />
        )}
      </Container>

      {/* Clean Minimal Footer */}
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
            spacing={0.5}
          >
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
              &copy; {new Date().getFullYear()} TableCraft
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Restaurant Directory
            </Typography>
          </Stack>
        </Container>
      </Box>

      {/* Restaurant Details Dialog */}
      <RestaurantDetailDialog
        open={Boolean(detailRestaurant)}
        restaurant={detailRestaurant}
        onClose={() => setDetailRestaurant(null)}
        onEdit={handleOpenEdit}
        onDelete={(target) => setDeleteTarget(target)}
      />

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
