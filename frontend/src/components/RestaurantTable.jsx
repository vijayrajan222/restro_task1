import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  Stack,
  Avatar,
  Link,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { getCuisinePalette, getInitials, getTelHref } from '../utils/cuisineStyles';

function RestaurantTable({ restaurants, onSelect, onEdit, onDelete }) {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3.5,
        overflowX: 'auto',
      }}
    >
      <Table sx={{ minWidth: 740 }}>
        <TableHead>
          <TableRow sx={{ bgcolor: '#F8FAFC' }}>
            <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Restaurant</TableCell>
            <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Cuisine</TableCell>
            <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Address</TableCell>
            <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }}>Contact</TableCell>
            <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }} align="center">
              Rating
            </TableCell>
            <TableCell sx={{ fontWeight: 700, color: 'text.secondary' }} align="right">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {restaurants.map((restaurant) => {
            const palette = getCuisinePalette(restaurant.cuisine);
            const numericRating =
              restaurant.rating !== null && restaurant.rating !== undefined && restaurant.rating !== ''
                ? Number(restaurant.rating)
                : null;

            return (
              <TableRow
                key={restaurant.id}
                hover
                onClick={() => onSelect?.(restaurant)}
                sx={{
                  cursor: 'pointer',
                  '&:last-child td, &:last-child th': { border: 0 },
                }}
              >
                <TableCell>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        bgcolor: palette.avatarBg,
                        color: palette.text,
                        fontWeight: 700,
                        fontSize: '0.8rem',
                      }}
                    >
                      {getInitials(restaurant.name)}
                    </Avatar>
                    <div>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {restaurant.name}
                      </Typography>
                      {restaurant.email && (
                        <Link
                          href={`mailto:${restaurant.email}`}
                          underline="hover"
                          color="text.secondary"
                          onClick={(e) => e.stopPropagation()}
                          sx={{ fontSize: '0.75rem' }}
                        >
                          {restaurant.email}
                        </Link>
                      )}
                    </div>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Chip
                    label={restaurant.cuisine || 'Dining'}
                    size="small"
                    sx={{
                      bgcolor: palette.softBg,
                      color: palette.text,
                      borderRadius: 2,
                    }}
                  />
                </TableCell>
                <TableCell sx={{ maxWidth: 260 }}>
                  <Typography variant="body2" color="text.secondary">
                    {restaurant.address}
                  </Typography>
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Link
                    href={getTelHref(restaurant.contact)}
                    underline="hover"
                    color="text.primary"
                    onClick={(e) => e.stopPropagation()}
                    sx={{ fontSize: '0.875rem', fontWeight: 500 }}
                  >
                    {restaurant.contact}
                  </Link>
                </TableCell>
                <TableCell align="center">
                  {numericRating !== null && !Number.isNaN(numericRating) ? (
                    <Stack direction="row" spacing={0.4} justifyContent="center" alignItems="center">
                      <StarRoundedIcon sx={{ fontSize: 16, color: '#D97706' }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {numericRating.toFixed(1)}
                      </Typography>
                    </Stack>
                  ) : (
                    <Typography variant="caption" color="text.secondary">
                      —
                    </Typography>
                  )}
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  <Tooltip title="Edit restaurant">
                    <IconButton
                      size="small"
                      color="secondary"
                      aria-label={`Edit ${restaurant.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(restaurant);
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
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(restaurant);
                      }}
                    >
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default RestaurantTable;
