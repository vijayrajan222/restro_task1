import { AppBar, Toolbar, Box, Typography, Button, Container, Stack } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

function Navbar({ onAddClick }) {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: '1px solid',
        borderColor: 'divider',
        backdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ py: 1, justifyContent: 'space-between', gap: 2 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2.5,
                background: 'linear-gradient(135deg, #D97706 0%, #92400E 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'common.white',
                boxShadow: '0 4px 12px rgba(180, 83, 9, 0.25)',
              }}
            >
              <RestaurantMenuIcon fontSize="small" />
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ lineHeight: 1.15, color: 'text.primary', fontSize: { xs: '1.05rem', sm: '1.2rem' } }}
              >
                TableCraft
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 500 }}
              >
                Restaurant Directory &amp; Management
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="contained"
            color="primary"
            startIcon={<AddRoundedIcon />}
            onClick={onAddClick}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Add Restaurant
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
