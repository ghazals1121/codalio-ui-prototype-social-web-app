import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import ProfileIndex from "./pages/ProfileIndex";
import ProfileMe from "./pages/ProfileMe";
import Settings from "./pages/Settings";
import ProfileUser from "./pages/ProfileUser";
import CreatePost from "./pages/CreatePost";
import SettingsPrivacy from "./pages/SettingsPrivacy";
import SettingsNotifications from "./pages/SettingsNotifications";
import SettingsAccount from "./pages/SettingsAccount";
import Login from "./pages/Login";
import AuthChoice from "./pages/AuthChoice";
import Signup from "./pages/Signup";
import AdminHome from "./pages/AdminHome";
import AdminUsers from "./pages/AdminUsers";
import AdminContent from "./pages/AdminContent";
import AdminAnalytics from "./pages/AdminAnalytics";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/profile" element={<ProfileIndex />} />
      <Route path="/profile/me" element={<ProfileMe />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/profile/:username" element={<ProfileUser />} />
      <Route path="/create" element={<CreatePost />} />
      <Route path="/settings/privacy" element={<SettingsPrivacy />} />
      <Route path="/settings/notifications" element={<SettingsNotifications />} />
      <Route path="/settings/account" element={<SettingsAccount />} />
      <Route path="/login" element={<Login />} />
      <Route path="/auth" element={<AuthChoice />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<AdminHome />} />
      <Route path="/admin/users" element={<AdminUsers />} />
      <Route path="/admin/content" element={<AdminContent />} />
      <Route path="/admin/analytics" element={<AdminAnalytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;