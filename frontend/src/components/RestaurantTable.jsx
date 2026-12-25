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
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

function RestaurantTable({ restaurants, onEdit, onDelete }) {
  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        overflowX: 'auto',
      }}
    >
      <Table sx={{ minWidth: 720 }}>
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
            const numericRating =
              restaurant.rating !== null && restaurant.rating !== undefined && restaurant.rating !== ''
                ? Number(restaurant.rating)
                : null;

            return (
              <TableRow
                key={restaurant.id}
                hover
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {restaurant.name}
                  </Typography>
                  {restaurant.email && (
                    <Typography variant="caption" color="text.secondary">
                      {restaurant.email}
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Chip
                    label={restaurant.cuisine || 'Dining'}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(180, 83, 9, 0.1)',
                      color: 'primary.dark',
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
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {restaurant.contact}
                  </Typography>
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
                      onClick={() => onEdit(restaurant)}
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
