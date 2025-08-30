// src/components/Course/CourseCard.tsx
import { Card, CardContent, CardActions, Typography, Button, Box } from "@mui/material";

export default function CourseCard({
  code, title, description, enrolled, onEnroll, onDrop
}: {
  code: string; title: string; description?: string;
  enrolled?: boolean;
  onEnroll?: () => void;
  onDrop?: () => void;
}) {
  return (
    // Glass-like square behind the card
    <Box
      sx={{
        width: 260,
        borderRadius: 1,
        p: 1,
        bgcolor: "rgba(214, 212, 212, 0.35)",              // 🔑 darker glass background
        border: "1px solid rgba(255,255,255,0.18)", // softer subtle border
        backdropFilter: "blur(8px)",              // blur effect
      }}
    >
      <Card
        elevation={3}
        sx={{
          width: "100%",
          height: 240,
          display: "flex",
          flexDirection: "column",
          borderRadius: 1,
          overflow: "hidden",

          transition: "transform 150ms ease, box-shadow 150ms ease",
          willChange: "transform",
          "&:hover": {
            transform: "translateY(-4px) scale(1.015)",
            boxShadow: (theme) => theme.shadows[8],
          },
        }}
      >
        {/* Top 1/4 colored section with course code */}
        <Box
          sx={{
            height: "25%",
            bgcolor: "#264b8b",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            px: 1.5,
          }}
        >
          <Box
            sx={{
              border: "1px solid white",
              px: 1.5,
              py: 0.2,
              borderRadius: "3px",
              bgcolor: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: "50px",
              minHeight: "22px",
            }}
          >
            <Typography
              variant="overline"
              sx={{ fontWeight: "bold", color: "white", lineHeight: 1.2 }}
            >
              {code}
            </Typography>
          </Box>
        </Box>

        <CardContent sx={{ flexGrow: 1, p: 1.5 }}>
          <Typography
            variant="h6"
            sx={{ mb: 1.2, fontSize: "1rem", textAlign: "center" }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: "0.85rem" }}
          >
            {description || "No description."}
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: "center", pb: 1 }}>
          {onEnroll && (
            <Button
              onClick={onEnroll}
              size="small"
              variant="contained"
              disabled={enrolled}
              sx={{
                bgcolor: enrolled ? "grey.400" : "#0d4396",
                color: "white",
                "&:hover": {
                  bgcolor: enrolled ? "grey.400" : "#1d3a6a",
                },
              }}
            >
              {enrolled ? "Enrolled" : "Enroll"}
            </Button>
          )}

          {onDrop && enrolled && (
            <Button
              onClick={onDrop}
              size="small"
              color="error"
              variant="outlined"
            >
              Drop
            </Button>
          )}
        </CardActions>
      </Card>
    </Box>
  );
}
