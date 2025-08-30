// src/pages/CoursesPage.tsx
import { useEffect, useMemo, useState } from "react";
import { Container, Grid, Typography, Snackbar, Alert, Box } from "@mui/material";
import NavBar from "../components/NavBar";
import CourseCard from "../components/Course/CourseCard";
import { listCourses, enroll, enrollmentsByStudent } from "../api";
import type { Course, Enrollment } from "../api";   // <-- type-only
import { useAuth } from "../context/AuthContext";
import bg from "../images/bg_webapp.jpeg";

export default function CoursesPage() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [myEnrollments, setMyEnrollments] = useState<Enrollment[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    listCourses().then(setCourses);
  }, []);
  useEffect(() => {
    if (user) enrollmentsByStudent(user.id).then(setMyEnrollments);
  }, [user]);

  const enrolledCourseIds = useMemo(
    () => new Set(myEnrollments.map((e) => e.courseId)),
    [myEnrollments]
  );

  async function handleEnroll(courseId: number) {
    if (!user) return;
    await enroll(user.id, courseId);
    setToast("Enrolled successfully");
    const updated = await enrollmentsByStudent(user.id);
    setMyEnrollments(updated);
  }

  return (
    <>
      <NavBar />
      {/* Background wrapper */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: `url(${bg})`, // <-- put your image path here
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container sx={{ py: 3 }}>
          <Typography variant="h5" sx={{ mb: 2, color: "white" }}>
            All Courses
          </Typography>
          <Grid container spacing={2}>
            {courses.map((c) => (
              <Grid xs={12} sm={6} md={4} key={c.id}>
                <CourseCard
                  code={c.code}
                  title={c.title}
                  description={c.description}
                  enrolled={enrolledCourseIds.has(c.id)}
                  onEnroll={() => handleEnroll(c.id)}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Snackbar
        open={!!toast}
        autoHideDuration={2500}
        onClose={() => setToast(null)}
      >
        <Alert severity="success" variant="filled">
          {toast}
        </Alert>
      </Snackbar>
    </>
  );
}
