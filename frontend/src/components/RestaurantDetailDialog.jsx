import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Stack,
  Chip,
  Button,
  IconButton,
  Avatar,
  Rating,
  Divider,
  Link,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import {
  getCuisinePalette,
  getInitials,
  formatUpdatedDate,
  getTelHref,
} from '../utils/cuisineStyles';

function RestaurantDetailDialog({ open, restaurant, onClose, onEdit, onDelete }) {
  if (!restaurant) return null;

  const palette = getCuisinePalette(restaurant.cuisine);
  const numericRating =
    restaurant.rating !== null && restaurant.rating !== undefined && restaurant.rating !== ''
      ? Number(restaurant.rating)
      : null;
  const updatedLabel = formatUpdatedDate(restaurant.updatedAt || restaurant.updated_at);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      {/* Colored Header Banner */}
      <Box
        sx={{
          height: 88,
          background: palette.bar,
          position: 'relative',
          px: 3,
          pt: 2,
        }}
      >
        <IconButton
          aria-label="Close details"
          onClick={onClose}
          size="small"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            color: 'common.white',
            bgcolor: 'rgba(15, 23, 42, 0.25)',
            '&:hover': { bgcolor: 'rgba(15, 23, 42, 0.42)' },
          }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ pt: 0, pb: 3, px: 3 }}>
        <Stack direction="row" spacing={2} alignItems="flex-end" sx={{ mt: -4, mb: 2 }}>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              bgcolor: palette.avatarBg,
              color: palette.text,
              fontWeight: 800,
              fontSize: '1.25rem',
              border: '3px solid #FFFFFF',
              boxShadow: '0 6px 16px rgba(15, 23, 42, 0.14)',
            }}
          >
            {getInitials(restaurant.name)}
          </Avatar>
          <Box sx={{ pb: 0.5 }}>
            <Chip
              label={restaurant.cuisine || 'Dining'}
              size="small"
              sx={{
                bgcolor: palette.softBg,
                color: palette.text,
                borderRadius: 2,
                fontSize: '0.75rem',
              }}
            />
          </Box>
        </Stack>

        <Typography variant="h5" color="text.primary" gutterBottom>
          {restaurant.name}
        </Typography>

        {numericRating !== null && !Number.isNaN(numericRating) && (
          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
            <Rating value={numericRating} precision={0.1} readOnly size="small" />
            <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
              {numericRating.toFixed(1)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              out of 5.0
            </Typography>
          </Stack>
        )}

        {restaurant.description ? (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.65 }}>
            {restaurant.description}
          </Typography>
        ) : (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2.5, fontStyle: 'italic' }}
          >
            No description provided yet.
          </Typography>
        )}

        <Divider sx={{ mb: 2.5 }} />

        <Stack spacing={1.75}>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <LocationOnOutlinedIcon
              sx={{ color: 'primary.main', mt: '2px', fontSize: 20, flexShrink: 0 }}
            />
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Address
              </Typography>
              <Typography variant="body2" color="text.primary" sx={{ lineHeight: 1.5 }}>
                {restaurant.address}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <PhoneOutlinedIcon
              sx={{ color: 'primary.main', mt: '2px', fontSize: 20, flexShrink: 0 }}
            />
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Phone
              </Typography>
              <Typography variant="body2">
                <Link
                  href={getTelHref(restaurant.contact)}
                  underline="hover"
                  color="text.primary"
                  sx={{ fontWeight: 600 }}
                >
                  {restaurant.contact}
                </Link>
              </Typography>
            </Box>
          </Stack>

          {restaurant.email && (
            <Stack direction="row" spacing={1.5} alignItems="flex-start">
              <EmailOutlinedIcon
                sx={{ color: 'primary.main', mt: '2px', fontSize: 20, flexShrink: 0 }}
              />
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  Email
                </Typography>
                <Typography variant="body2">
                  <Link href={`mailto:${restaurant.email}`} underline="hover" color="primary.dark">
                    {restaurant.email}
                  </Link>
                </Typography>
              </Box>
            </Stack>
          )}

          {updatedLabel && (
            <Stack direction="row" spacing={1.5} alignItems="center">
              <ScheduleRoundedIcon sx={{ color: 'text.disabled', fontSize: 18 }} />
              <Typography variant="caption" color="text.secondary">
                Last updated {updatedLabel}
              </Typography>
            </Stack>
          )}
        </Stack>
      </DialogContent>

      <Divider />
      <DialogActions sx={{ px: 3, py: 2, justifyContent: 'space-between' }}>
        <Button
          color="error"
          startIcon={<DeleteOutlineRoundedIcon />}
          onClick={() => {
            onClose();
            onDelete(restaurant);
          }}
        >
          Delete
        </Button>
        <Stack direction="row" spacing={1}>
          <Button onClick={onClose} color="inherit">
            Close
          </Button>
          <Button
            variant="contained"
            startIcon={<EditOutlinedIcon />}
            onClick={() => {
              onClose();
              onEdit(restaurant);
            }}
          >
            Edit Restaurant
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
}

export default RestaurantDetailDialog;
