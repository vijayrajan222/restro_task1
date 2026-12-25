import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Stack,
  Chip,
  Box,
  IconButton,
  Tooltip,
  Divider,
  Avatar,
  Link,
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import {
  getCuisinePalette,
  getInitials,
  formatUpdatedDate,
  getTelHref,
} from '../utils/cuisineStyles';

function RestaurantCard({ restaurant, onSelect, onEdit, onDelete }) {
  const palette = getCuisinePalette(restaurant.cuisine);
  const numericRating =
    restaurant.rating !== null && restaurant.rating !== undefined && restaurant.rating !== ''
      ? Number(restaurant.rating)
      : null;
  const updatedLabel = formatUpdatedDate(restaurant.updatedAt || restaurant.updated_at);

  const stop = (fn) => (event) => {
    event.stopPropagation();
    fn();
  };

  return (
    <Card
      onClick={() => onSelect?.(restaurant)}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-4px)',
          borderColor: 'rgba(180, 83, 9, 0.32)',
          boxShadow: '0 14px 32px rgba(15, 23, 42, 0.09)',
        },
      }}
    >
      {/* Subtle cuisine-tinted accent bar */}
      <Box sx={{ height: 5, background: palette.bar }} />

      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1.5} mb={2}>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0 }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: palette.avatarBg,
                color: palette.text,
                fontWeight: 700,
                fontSize: '0.9rem',
                border: '1px solid',
                borderColor: palette.softBg,
              }}
            >
              {getInitials(restaurant.name)}
            </Avatar>
            <Chip
              label={restaurant.cuisine || 'Dining'}
              size="small"
              sx={{
                bgcolor: palette.softBg,
                color: palette.text,
                borderRadius: 2,
                fontSize: '0.74rem',
              }}
            />
          </Stack>

          {numericRating !== null && !Number.isNaN(numericRating) && (
            <Stack
              direction="row"
              spacing={0.4}
              alignItems="center"
              sx={{
                px: 1,
                py: 0.35,
                borderRadius: 2,
                bgcolor: 'rgba(245, 158, 11, 0.14)',
                color: '#92400E',
                flexShrink: 0,
              }}
            >
              <StarRoundedIcon sx={{ fontSize: 16, color: '#D97706' }} />
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {numericRating.toFixed(1)}
              </Typography>
            </Stack>
          )}
        </Stack>

        <Typography
          variant="h6"
          color="text.primary"
          sx={{
            mb: 0.65,
            fontSize: '1.1rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {restaurant.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            minHeight: 40,
            lineHeight: 1.45,
            fontStyle: restaurant.description ? 'normal' : 'italic',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {restaurant.description || 'Click to view details or add a description.'}
        </Typography>

        <Stack spacing={1.05}>
          <Stack direction="row" spacing={1.1} alignItems="flex-start">
            <LocationOnOutlinedIcon
              fontSize="small"
              sx={{ color: 'text.secondary', mt: '2px', flexShrink: 0, fontSize: 18 }}
            />
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                lineHeight: 1.45,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              {restaurant.address}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1.1} alignItems="center">
            <PhoneOutlinedIcon
              fontSize="small"
              sx={{ color: 'text.secondary', flexShrink: 0, fontSize: 18 }}
            />
            <Link
              href={getTelHref(restaurant.contact)}
              underline="hover"
              color="text.primary"
              onClick={(e) => e.stopPropagation()}
              sx={{ fontSize: '0.875rem', fontWeight: 500 }}
            >
              {restaurant.contact}
            </Link>
          </Stack>

          {restaurant.email && (
            <Stack direction="row" spacing={1.1} alignItems="center">
              <EmailOutlinedIcon
                fontSize="small"
                sx={{ color: 'text.secondary', flexShrink: 0, fontSize: 18 }}
              />
              <Link
                href={`mailto:${restaurant.email}`}
                underline="hover"
                color="text.secondary"
                onClick={(e) => e.stopPropagation()}
                noWrap
                title={restaurant.email}
                sx={{ fontSize: '0.875rem' }}
              >
                {restaurant.email}
              </Link>
            </Stack>
          )}
        </Stack>
      </CardContent>

      <Divider />
      <CardActions sx={{ px: 2.25, py: 1.1, justifyContent: 'space-between', bgcolor: '#FCFDFE' }}>
        <Typography variant="caption" color="text.secondary">
          {updatedLabel ? `Updated ${updatedLabel}` : 'View details'}
        </Typography>
        <Box>
          <Tooltip title="Edit restaurant">
            <IconButton
              size="small"
              color="secondary"
              aria-label={`Edit ${restaurant.name}`}
              onClick={stop(() => onEdit(restaurant))}
              sx={{
                mr: 0.5,
                '&:hover': { bgcolor: 'rgba(30, 41, 59, 0.08)' },
              }}
            >
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete restaurant">
            <IconButton
              size="small"
              color="error"
              aria-label={`Delete ${restaurant.name}`}
              onClick={stop(() => onDelete(restaurant))}
              sx={{
                '&:hover': { bgcolor: 'rgba(220, 38, 38, 0.08)' },
              }}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  );
}

export default RestaurantCard;
