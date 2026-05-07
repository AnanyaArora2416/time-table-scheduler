import { defineConfig } from "vite";

export default defineConfig({
  root: "./",
  publicDir: "public",

  server: {
    open: false,
  },

  build: {
    rollupOptions: {
      input: {
        main: "./index.html",
        login: "./src/pages/login.html",
        register: "./src/pages/register.html",
        dashboard: "./src/pages/dashboard.html",
        teacherDashboard: "./src/pages/dashboard-teacher.html",
        studentDashboard: "./src/pages/dashboard-student.html",
        labDashboard: "./src/pages/dashboard-lab.html",
        adminTimetable: "./src/pages/admin-timetable.html",
        timetable: "./src/pages/timetable.html",
        assignments: "./src/pages/assignments.html",
      }
    }
  }
});
