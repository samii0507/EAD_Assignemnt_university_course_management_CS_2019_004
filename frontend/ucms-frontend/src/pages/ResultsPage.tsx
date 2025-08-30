// src/pages/ResultsPage.tsx
import { useEffect, useState } from "react";
import {
  Container, Typography, Table, TableHead, TableRow, TableCell,
  TableBody, Paper, CircularProgress, Box, Alert, Button
} from "@mui/material";
import NavBar from "../components/NavBar";
import { resultsByStudent } from "../api";
import type { Result } from "../api";
import { useAuth } from "../context/AuthContext";

// ✅ import the background image (if inside src/images)
import bg from "../images/bg_webapp.jpeg";

export default function ResultsPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function load() {
    if (!user) return;
    try {
      setErr(null);
      setLoading(true);
      const data = await resultsByStudent(Number(user.id));
      setRows(data);
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || "Failed to load results";
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [user]);

  return (
    <>
      <NavBar />
      {/* Background wrapper */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `url(${bg})`, // or "url('/bg_webapp.jpeg')" if in public/
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          py: 3,
        }}
      >
        <Container>
          <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography variant="h5" sx={{ color: "white" }}>My Results</Typography>
            <Button onClick={load} disabled={loading} variant="contained">
              Refresh
            </Button>
          </Box>

          {loading && (
            <Box display="flex" justifyContent="center" sx={{ my: 6 }}>
              <CircularProgress />
            </Box>
          )}

          {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

          {!loading && !err && rows.length === 0 && (
            <Alert severity="info">No results yet.</Alert>
          )}

          {!loading && !err && rows.length > 0 && (
            <Paper variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Course</TableCell>
                    <TableCell>Grade</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell>{r.courseCode} — {r.courseTitle}</TableCell>
                      <TableCell>{r.grade ?? "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          )}
        </Container>
      </Box>
    </>
  );
}
