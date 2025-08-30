import { Box, Paper, Stack, Typography, Divider, Link } from "@mui/material";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        display: "grid",
        placeItems: "center",
        backgroundImage: `url(/bg.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        
      }}
    >
      <Box sx={{ position: "absolute", inset: 0 }} />

      <Paper
        elevation={8}
        sx={{
          position: "relative",
          zIndex: 1,
          width: { xs: "92vw", sm: 520 },
          p: 4,
          borderRadius: 3,
          backdropFilter: "blur(2px)"
        }}
      >
        <Stack spacing={0.5} alignItems="center" mb={3}>
          <Typography variant="h2" sx={{ fontWeight: 700, color: "primary.main" }}>
            eKelaniya
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            University of Kelaniya
          </Typography>
        </Stack>

        {children}

        <Divider sx={{ my: 2 }} />
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="body2" color="text.secondary">English (en)</Typography>
          <Link href="#" color="text.secondary" underline="hover" variant="body2">Cookies notice</Link>
        </Stack>
      </Paper>
    </Box>
  );
}
