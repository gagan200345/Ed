import { useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Motion from "./Components/Motion";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Contact from "./Pages/Contact";
import Navbar from "./Components/Navbar";
import ErrorPage from "./Pages/Error";
import Footer from "./Components/Footer";
import Logout from "./Pages/Logout";
import Service from "./Pages/Service";
import AdminLayout from "./Components/layouts/Admin-layout";
import AdminUsers from "./Pages/AdminUsers";
import AdminContacts from "./Pages/AdminContacts";
import AdminUserEdit from "./Pages/AdminUserEdit";

const titles = {
  "/": "Design & development",
  "/about": "About",
  "/service": "Services",
  "/contact": "Project enquiry",
  "/login": "Sign in",
  "/register": "Create account",
  "/logout": "Sign out",
};

function Site() {
  const { pathname } = useLocation();
  const admin = pathname === "/admin" || pathname.startsWith("/admin/");
  useLayoutEffect(() => {
    document.title =
      (admin ? "Dashboard" : titles[pathname] || "Not found") + " | Web Studio";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, admin]);

  return (
    <>
      <Motion />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminUsers />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="users/:id/edit" element={<AdminUserEdit />} />
          <Route path="contacts" element={<AdminContacts />} />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      {!admin && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
