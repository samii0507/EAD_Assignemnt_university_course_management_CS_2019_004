// src/pages/MyCoursesPage.tsx
import { useEffect, useMemo, useState } from "react";
import { Container, Grid, Typography, Snackbar, Alert, Box } from "@mui/material";
import NavBar from "../components/NavBar";
import CourseCard from "../components/Course/CourseCard";
import { enrollmentsByStudent, drop, listCourses } from "../api";
import type { Course, Enrollment } from "../api";
import { useAuth } from "../context/AuthContext";
import bg from "../images/bg_webapp.jpeg"; // <-- same image as CoursesPage

export default function MyCoursesPage() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => { listCourses().then(setCourses); }, []);
  useEffect(() => { if (user) enrollmentsByStudent(user.id).then(setEnrollments); }, [user]);

  const courseMap = useMemo(() => new Map(courses.map(c => [c.id, c])), [courses]);

  async function handleDrop(courseId: number) {
    if (!user) return;
    await drop(user.id, courseId);
    setToast("Dropped course");
    setEnrollments(await enrollmentsByStudent(user.id));
  }

  return (
    <>
      <NavBar />
      {/* Background wrapper */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `url(${bg})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container sx={{ py: 3 }}>
          <Typography variant="h5" sx={{ mb: 2, color: "Black" }}>My Courses</Typography>
          <Grid container spacing={2}>
            {enrollments.map(e => {
              const c = courseMap.get(e.courseId);
              if (!c) return null;
              return (
                <Grid xs={12} sm={6} md={4} key={e.id}>
                  <CourseCard
                    code={c.code}
                    title={c.title}
                    description={c.description}
                    enrolled
                    onDrop={() => handleDrop(c.id)}
                  />
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
      <Snackbar open={!!toast} autoHideDuration={2500} onClose={() => setToast(null)}>
        <Alert severity="info" variant="filled">{toast}</Alert>
      </Snackbar>
    </>
  );
}
