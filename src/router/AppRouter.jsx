import { Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing";
import Journey from "../pages/Journey";
import Projects from "../pages/Projects";
import Technicals from "../pages/Technicals";
import Experience from "../pages/Experience";
import CompetitiveCoding from "../pages/CompetitiveCoding";
import YouTube from "../pages/YouTube";
import Blog from "../pages/Blog";
import BlogPost from "../pages/BlogPost";
import Logs from "../pages/Logs";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import Signup from "../pages/Signup";
import Login from "../pages/Login";

export default function AppRouter() {
  return (
    <Routes>
      {/* MAIN PAGES */}
      <Route path="/" element={<Landing />} />
      <Route path="/journey" element={<Journey />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/technicals" element={<Technicals />} />
      <Route path="/experience" element={<Experience />} />
      <Route path="/cp" element={<CompetitiveCoding />} />
      <Route path="/youtube" element={<YouTube />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* BLOG ROUTES */}
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogPost />} />

      {/* DAILY LOGS */}
      <Route path="/logs" element={<Logs />} />

      {/* CONTACT */}
      <Route path="/contact" element={<Contact />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
