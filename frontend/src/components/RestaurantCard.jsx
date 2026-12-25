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
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

function RestaurantCard({ restaurant, onEdit, onDelete }) {
  const numericRating =
    restaurant.rating !== null && restaurant.rating !== undefined && restaurant.rating !== ''
      ? Number(restaurant.rating)
      : null;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover': {
          transform: 'translateY(-3px)',
          borderColor: 'rgba(180, 83, 9, 0.35)',
          boxShadow: '0 12px 28px rgba(15, 23, 42, 0.08)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1} mb={1.5}>
          <Chip
            label={restaurant.cuisine || 'Dining'}
            size="small"
            sx={{
              bgcolor: 'rgba(180, 83, 9, 0.1)',
              color: 'primary.dark',
              borderRadius: 2,
              fontSize: '0.75rem',
            }}
          />
          {numericRating !== null && !Number.isNaN(numericRating) && (
            <Stack
              direction="row"
              spacing={0.4}
              alignItems="center"
              sx={{
                px: 1,
                py: 0.35,
                borderRadius: 2,
                bgcolor: 'rgba(245, 158, 11, 0.12)',
                color: '#92400E',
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
            mb: 0.75,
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

        {restaurant.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 2,
              minHeight: 40,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {restaurant.description}
          </Typography>
        )}

        <Stack spacing={1.1} sx={{ mt: restaurant.description ? 0 : 1.5 }}>
          <Stack direction="row" spacing={1.1} alignItems="flex-start">
            <LocationOnOutlinedIcon
              fontSize="small"
              sx={{ color: 'text.secondary', mt: '2px', flexShrink: 0, fontSize: 18 }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.45 }}>
              {restaurant.address}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1.1} alignItems="center">
            <PhoneOutlinedIcon
              fontSize="small"
              sx={{ color: 'text.secondary', flexShrink: 0, fontSize: 18 }}
            />
            <Typography variant="body2" color="text.primary" sx={{ fontWeight: 500 }}>
              {restaurant.contact}
            </Typography>
          </Stack>

          {restaurant.email && (
            <Stack direction="row" spacing={1.1} alignItems="center">
              <EmailOutlinedIcon
                fontSize="small"
                sx={{ color: 'text.secondary', flexShrink: 0, fontSize: 18 }}
              />
              <Typography
                variant="body2"
                color="text.secondary"
                noWrap
                title={restaurant.email}
              >
                {restaurant.email}
              </Typography>
            </Stack>
          )}
        </Stack>
      </CardContent>

      <Divider />
      <CardActions sx={{ px: 2, py: 1.25, justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.secondary">
          ID #{restaurant.id}
        </Typography>
        <Box>
          <Tooltip title="Edit restaurant">
            <IconButton
              size="small"
              color="secondary"
              aria-label={`Edit ${restaurant.name}`}
              onClick={() => onEdit(restaurant)}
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
              onClick={() => onDelete(restaurant)}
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
