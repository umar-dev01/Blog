import { BrowserRouter, Routes, Route } from "react-router-dom";
import BlogNavbar from "../src/blog/compunents/BlogNavbar";
import BlogHome from "../src/blog/pages/BlogHome";
import BlogPost from "../src/blog/pages/BlogPost";
import BlogAbout from "../src/blog/pages/BlogAbout";
function BlogApp() {
  return (
    <BrowserRouter>
      <BlogNavbar />
      <Routes>
        <Route path="/" element={<BlogHome />} />
        <Route path="/blog/posts/:id" element={<BlogPost />} />
        <Route path="/blog/about" element={<BlogAbout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default BlogApp;
