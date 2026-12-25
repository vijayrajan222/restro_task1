import { useEffect, useState } from 'react';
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
  CircularProgress,
  IconButton,
  Typography,
  Stack,
  Box,
  Rating,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

const CUISINE_OPTIONS = [
  'Indian',
  'Italian',
  'Japanese',
  'Mexican',
  'Mediterranean',
  'Chinese',
  'Thai',
  'American',
  'French',
  'Cafe & Bakery',
  'Other',
];

const EMPTY_FORM = {
  name: '',
  address: '',
  contact: '',
  email: '',
  cuisine: '',
  rating: '',
  description: '',
};

const validateForm = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Restaurant name is required';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else if (values.name.trim().length > 120) {
    errors.name = 'Name must be at most 120 characters';
  }

  if (!values.address.trim()) {
    errors.address = 'Address is required';
  } else if (values.address.trim().length < 5) {
    errors.address = 'Please provide a complete address (at least 5 characters)';
  }

  if (!values.contact.trim()) {
    errors.contact = 'Contact number is required';
  } else if (values.contact.trim().length < 7 || values.contact.trim().length > 30) {
    errors.contact = 'Contact number must be between 7 and 30 characters';
  } else if (!/^[0-9+\-()\s.]+$/.test(values.contact.trim())) {
    errors.contact = 'Only numbers, spaces, +, -, (, ), and . are allowed';
  }

  if (values.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
  }

  if (values.rating !== '' && values.rating !== null) {
    const parsed = Number(values.rating);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 5) {
      errors.rating = 'Rating must be between 0 and 5';
    }
  }

  return errors;
};

function RestaurantFormDialog({ open, restaurant, onClose, onSubmit, submitting }) {
  const isEditing = Boolean(restaurant);
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (open) {
      if (restaurant) {
        setFormValues({
          name: restaurant.name || '',
          address: restaurant.address || '',
          contact: restaurant.contact || '',
          email: restaurant.email || '',
          cuisine: restaurant.cuisine || '',
          rating:
            restaurant.rating !== null && restaurant.rating !== undefined
              ? String(restaurant.rating)
              : '',
          description: restaurant.description || '',
        });
      } else {
        setFormValues(EMPTY_FORM);
      }
      setErrors({});
      setSubmitError('');
    }
  }, [open, restaurant]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: formValues.name.trim(),
      address: formValues.address.trim(),
      contact: formValues.contact.trim(),
      email: formValues.email.trim() || null,
      cuisine: formValues.cuisine.trim() || null,
      rating: formValues.rating === '' ? null : Number(formValues.rating),
      description: formValues.description.trim() || null,
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setSubmitError(err.message || 'Failed to save restaurant');
      if (Array.isArray(err.fieldErrors) && err.fieldErrors.length > 0) {
        const mapped = {};
        err.fieldErrors.forEach((fe) => {
          if (fe.field) mapped[fe.field] = fe.message;
        });
        setErrors((prev) => ({ ...prev, ...mapped }));
      }
    }
  };

  const ratingValue = formValues.rating === '' ? 0 : Number(formValues.rating);

  return (
    <Dialog open={open} onClose={submitting ? undefined : onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle sx={{ pb: 1, pr: 6 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <div>
              <Typography variant="h6">
                {isEditing ? 'Edit Restaurant' : 'Add New Restaurant'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {isEditing
                  ? 'Update the details below and save your changes.'
                  : 'Enter the restaurant details to add it to your directory.'}
              </Typography>
            </div>
            <IconButton
              aria-label="Close dialog"
              onClick={onClose}
              disabled={submitting}
              sx={{ position: 'absolute', right: 12, top: 12 }}
            >
              <CloseRoundedIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent dividers sx={{ py: 2.5 }}>
          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {submitError}
            </Alert>
          )}

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Restaurant Name"
                placeholder="e.g., Saffron Courtyard"
                required
                fullWidth
                autoFocus
                value={formValues.name}
                onChange={handleChange('name')}
                error={Boolean(errors.name)}
                helperText={errors.name}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Address"
                placeholder="Street, neighborhood, city, and postal code"
                required
                fullWidth
                multiline
                minRows={2}
                value={formValues.address}
                onChange={handleChange('address')}
                error={Boolean(errors.address)}
                helperText={errors.address}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Contact Number"
                placeholder="+91 80 4123 7890"
                required
                fullWidth
                value={formValues.contact}
                onChange={handleChange('contact')}
                error={Boolean(errors.contact)}
                helperText={errors.contact}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                label="Email (Optional)"
                type="email"
                placeholder="hello@restaurant.com"
                fullWidth
                value={formValues.email}
                onChange={handleChange('email')}
                error={Boolean(errors.email)}
                helperText={errors.email}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                label="Cuisine Type (Optional)"
                fullWidth
                value={formValues.cuisine}
                onChange={handleChange('cuisine')}
                error={Boolean(errors.cuisine)}
                helperText={errors.cuisine}
              >
                <MenuItem value="">
                  <em>None specified</em>
                </MenuItem>
                {CUISINE_OPTIONS.map((cuisine) => (
                  <MenuItem key={cuisine} value={cuisine}>
                    {cuisine}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box
                sx={{
                  height: '100%',
                  px: 1.5,
                  py: 1,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: errors.rating ? 'error.main' : 'rgba(0, 0, 0, 0.23)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="caption" color="text.secondary">
                    Rating (Optional)
                  </Typography>
                  {formValues.rating !== '' && (
                    <Button
                      size="small"
                      sx={{ p: 0, minWidth: 'auto', fontSize: '0.7rem' }}
                      onClick={() => setFormValues((prev) => ({ ...prev, rating: '' }))}
                    >
                      Clear
                    </Button>
                  )}
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center" mt={0.25}>
                  <Rating
                    name="restaurant-rating"
                    value={Number.isNaN(ratingValue) ? 0 : ratingValue}
                    precision={0.5}
                    onChange={(_event, newValue) => {
                      setFormValues((prev) => ({
                        ...prev,
                        rating: newValue === null ? '' : String(newValue),
                      }));
                      if (errors.rating) setErrors((prev) => ({ ...prev, rating: '' }));
                    }}
                  />
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                    {formValues.rating === '' ? '—' : Number(formValues.rating).toFixed(1)}
                  </Typography>
                </Stack>
                {errors.rating && (
                  <Typography variant="caption" color="error">
                    {errors.rating}
                  </Typography>
                )}
              </Box>
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Short Description (Optional)"
                placeholder="Signature dishes, atmosphere, or highlights..."
                fullWidth
                multiline
                minRows={2}
                value={formValues.description}
                onChange={handleChange('description')}
                error={Boolean(errors.description)}
                helperText={errors.description}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={submitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={submitting}
            startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : null}
          >
            {submitting
              ? isEditing
                ? 'Saving...'
                : 'Adding...'
              : isEditing
                ? 'Save Changes'
                : 'Add Restaurant'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default RestaurantFormDialog;
