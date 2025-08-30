// src/pages/AdminDashboard.tsx
import { useEffect, useMemo, useState } from "react";
import {
  Container, Tabs, Tab, Box, Stack, TextField, Button, Paper, Typography,
  Table, TableHead, TableRow, TableCell, TableBody, MenuItem, Snackbar, Alert
} from "@mui/material";
import NavBar from "../components/NavBar";
import {
  listCourses, createCourse, updateCourse, deleteCourse,
  listInstructors, createInstructor, updateInstructor, deleteInstructor,
  enrollmentsByCourse, resultsByCourse, upsertResult
} from "../api";
import type { Course, Instructor, Enrollment, Result } from "../api";


import bg from "../images/bg_webapp.jpeg";

function TabPanel({ value, index, children }: any) {
  return value === index ? <Box sx={{ mt: 2 }}>{children}</Box> : null;
}

export default function AdminDashboard() {
  const [tab, setTab] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  /* ---------- Courses ----------- */
  const [courses, setCourses] = useState<Course[]>([]);
  const [cForm, setCForm] = useState<Partial<Course> & { instructorId?: number }>({});
  const [editingCourseId, setEditingCourseId] = useState<number | null>(null);

  /* ---------- Instructors ------- */
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [iForm, setIForm] = useState<Partial<Instructor>>({});
  const [editingInstructorId, setEditingInstructorId] = useState<number | null>(null);

  /* ---------- Results ----------- */
  const [edit, setEdit] = useState<Record<number, { marks?: number; grade?: string }>>({});
  const [courseIdForResults, setCourseIdForResults] = useState<number | "">("");
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const resultByEnrollment = useMemo(() => {
    const m = new Map<number, Result>();
    results.forEach(r => m.set(r.enrollmentId, r));
    return m;
  }, [results]);

  useEffect(() => {
    listCourses().then(setCourses);
    listInstructors().then(setInstructors);
  }, []);

  async function submitCourse() {
    if (!cForm.code || !cForm.title || !cForm.instructorId) return;
    if (editingCourseId) {
      await updateCourse(editingCourseId, {
        code: cForm.code, title: cForm.title,
        description: cForm.description, credits: cForm.credits,
        instructorId: cForm.instructorId
      });
      setToast("Course updated");
    } else {
      await createCourse({
        code: cForm.code, title: cForm.title,
        description: cForm.description, credits: cForm.credits,
        instructorId: cForm.instructorId
      });
      setToast("Course created");
    }
    setCForm({}); setEditingCourseId(null);
    setCourses(await listCourses());
  }
  async function editCourse(c: Course) {
    setEditingCourseId(c.id);
    setCForm({
      code: c.code, title: c.title, description: c.description,
      credits: c.credits, instructorId: c.instructorId
    });
  }
  async function removeCourse(id: number) {
    await deleteCourse(id);
    setToast("Course deleted");
    setCourses(await listCourses());
  }

  async function submitInstructor() {
    if (!iForm.name || !iForm.email) return;
    if (editingInstructorId) {
      await updateInstructor(editingInstructorId, { name: iForm.name, email: iForm.email, phone: iForm.phone });
      setToast("Instructor updated");
    } else {
      await createInstructor({ name: iForm.name, email: iForm.email, phone: iForm.phone });
      setToast("Instructor created");
    }
    setIForm({}); setEditingInstructorId(null);
    setInstructors(await listInstructors());
  }
  async function editInstructor(i: Instructor) {
    setEditingInstructorId(i.id);
    setIForm({ name: i.name, email: i.email, phone: i.phone });
  }
  async function removeInstructor(id: number) {
    await deleteInstructor(id);
    setToast("Instructor deleted");
    setInstructors(await listInstructors());
  }

  async function loadResultsForCourse(cid: number) {
    const [ens, rs] = await Promise.all([enrollmentsByCourse(cid), resultsByCourse(cid)]);
    setEnrollments(ens);
    setResults(rs);
    const seed: Record<number, { marks?: number; grade?: string }> = {};
    rs.forEach(r => { seed[r.enrollmentId] = { marks: r.marks ?? undefined, grade: r.grade ?? undefined }; });
    setEdit(seed);
  }

  async function saveMark(enrollmentId: number) {
    const row = edit[enrollmentId] ?? {};
    await upsertResult(enrollmentId, row.marks, row.grade);
    setToast("Result saved");
    if (typeof courseIdForResults === "number") {
      const rs = await resultsByCourse(courseIdForResults);
      setResults(rs);
      const seed: Record<number, { marks?: number; grade?: string }> = {};
      rs.forEach(r => { seed[r.enrollmentId] = { marks: r.marks ?? undefined, grade: r.grade ?? undefined }; });
      setEdit(seed);
    }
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
          py: 3,
        }}
      >
        <Container>
         

          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            <Tab label="Courses" />
            <Tab label="Instructors" />
            <Tab label="Results" />
          </Tabs>

          {/* --------- COURSES --------- */}
          <TabPanel value={tab} index={0}>
            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                {editingCourseId ? "Edit Course" : "Create Course"}
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField label="Code" value={cForm.code ?? ""} onChange={e => setCForm(f => ({ ...f, code: e.target.value }))} />
                <TextField label="Title" value={cForm.title ?? ""} onChange={e => setCForm(f => ({ ...f, title: e.target.value }))} sx={{ flex: 1 }} />
                <TextField label="Credits" type="number" value={cForm.credits ?? ""} onChange={e => setCForm(f => ({ ...f, credits: Number(e.target.value) }))} sx={{ width: 140 }} />
                <TextField
                  select label="Instructor" value={cForm.instructorId ?? ""}
                  onChange={e => setCForm(f => ({ ...f, instructorId: Number(e.target.value) }))} sx={{ minWidth: 200 }}>
                  {instructors.map(i => <MenuItem key={i.id} value={i.id}>{i.name}</MenuItem>)}
                </TextField>
              </Stack>
              <TextField label="Description" multiline minRows={2} sx={{ mt: 2 }} fullWidth
                value={cForm.description ?? ""} onChange={e => setCForm(f => ({ ...f, description: e.target.value }))} />
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="contained" onClick={submitCourse}>{editingCourseId ? "Update" : "Create"}</Button>
                {editingCourseId && <Button onClick={() => { setEditingCourseId(null); setCForm({}); }}>Cancel</Button>}
              </Stack>
            </Paper>

            <Paper variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Code</TableCell><TableCell>Title</TableCell><TableCell>Credits</TableCell><TableCell>Instructor</TableCell><TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {courses.map(c => (
                    <TableRow key={c.id}>
                      <TableCell>{c.code}</TableCell>
                      <TableCell>{c.title}</TableCell>
                      <TableCell>{c.credits ?? "-"}</TableCell>
                      <TableCell>{c.instructorId ?? "-"}</TableCell>
                      <TableCell align="right">
                        <Button size="small" onClick={() => editCourse(c)}>Edit</Button>
                        <Button size="small" color="error" onClick={() => removeCourse(c.id)}>Delete</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </TabPanel>

          {/* ------- INSTRUCTORS ------- */}
          <TabPanel value={tab} index={1}>
            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                {editingInstructorId ? "Edit Instructor" : "Create Instructor"}
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField label="Name" value={iForm.name ?? ""} onChange={e => setIForm(f => ({ ...f, name: e.target.value }))} />
                <TextField label="Email" value={iForm.email ?? ""} onChange={e => setIForm(f => ({ ...f, email: e.target.value }))} />
                <TextField label="Phone" value={iForm.phone ?? ""} onChange={e => setIForm(f => ({ ...f, phone: e.target.value }))} />
              </Stack>
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="contained" onClick={submitInstructor}>{editingInstructorId ? "Update" : "Create"}</Button>
                {editingInstructorId && <Button onClick={() => { setEditingInstructorId(null); setIForm({}); }}>Cancel</Button>}
              </Stack>
            </Paper>

            <Paper variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell><TableCell>Email</TableCell><TableCell>Phone</TableCell><TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {instructors.map(i => (
                    <TableRow key={i.id}>
                      <TableCell>{i.name}</TableCell>
                      <TableCell>{i.email}</TableCell>
                      <TableCell>{i.phone ?? "-"}</TableCell>
                      <TableCell align="right">
                        <Button size="small" onClick={() => editInstructor(i)}>Edit</Button>
                        <Button size="small" color="error" onClick={() => removeInstructor(i.id)}>Delete</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </TabPanel>

          {/* ---------- RESULTS ---------- */}
          <TabPanel value={tab} index={2}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <TextField
                select label="Select Course" sx={{ minWidth: 280 }}
                value={courseIdForResults} onChange={async (e) => {
                  const cid = Number(e.target.value);
                  setCourseIdForResults(cid);
                  await loadResultsForCourse(cid);
                }}>
                {courses.map(c => <MenuItem key={c.id} value={c.id}>{c.code} — {c.title}</MenuItem>)}
              </TextField>
              <Button disabled={!courseIdForResults} onClick={() => courseIdForResults && loadResultsForCourse(Number(courseIdForResults))}>
                Refresh
              </Button>
            </Stack>

            {courseIdForResults && (
              <Paper variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Student</TableCell>
                      <TableCell>Marks</TableCell>
                      <TableCell>Grade</TableCell>
                      <TableCell align="right">Save</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {enrollments.map(e => (
                      <TableRow key={e.id}>
                        <TableCell>{e.studentUsername ?? e.studentId}</TableCell>
                        <TableCell>
                          <TextField
                            type="number" size="small" sx={{ width: 120 }}
                            value={edit[e.id]?.marks ?? ""}
                            onChange={(ev) => {
                              const v = ev.target.value;
                              setEdit(prev => ({
                                ...prev,
                                [e.id]: { ...prev[e.id], marks: v === "" ? undefined : Number(v) }
                              }));
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            size="small" sx={{ width: 120 }}
                            value={edit[e.id]?.grade ?? ""}
                            onChange={(ev) => {
                              const v = ev.target.value || undefined;
                              setEdit(prev => ({ ...prev, [e.id]: { ...prev[e.id], grade: v } }));
                            }}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Button size="small" variant="contained" onClick={() => saveMark(e.id)}>
                            Save
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Paper>
            )}
          </TabPanel>
        </Container>
      </Box>

      <Snackbar open={!!toast} autoHideDuration={2500} onClose={() => setToast(null)}>
        <Alert severity="success" variant="filled">{toast}</Alert>
      </Snackbar>
    </>
  );
}
