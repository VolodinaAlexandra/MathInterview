import React from "react";
import { Route, Routes } from "react-router-dom";
import AllProblems from "../Pages/AllTasks/AllProblems";
import PostProblem from "../Pages/PostTask/PostProblem";
import TaskPage from "../Pages/TaskPage/TaskPage";
import LoginPage from "../Pages/LoginPage/LoginPage";
import Profile from "../Pages/Profile/Profile";
import MainPage from "../Pages/MainPage/MainPage";
import AdminPanel from "../Pages/AdminPanel/AdminPanel";
// import AuthButton from "../Components/AuthButton";

export default function AppRouter() {
  return (
    <Routes>
      {/* <AuthButton /> */}
      <Route path="/" element={<MainPage />} />
      <Route path="/tasks" element={<AllProblems />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/post" element={<PostProblem />} />
      <Route path="/task/:taskNumber" element={<TaskPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}
