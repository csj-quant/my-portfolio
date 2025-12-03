import { blogPosts } from "../data/blog";
import BlogCard from "../components/BlogCard";
import SectionHeader from "../components/SectionHeader";

export default function Blog() {
  return (
    <div className="page-container">
      <SectionHeader title="Blog" subtitle="Quant • C++ • Microstructure • Ideas" />

      <div className="blog-grid">
        {blogPosts.map((post) => (
          <BlogCard
            key={post.id}
            id={post.id}
            title={post.title}
            date={post.date}
            summary={post.summary}
          />
        ))}
      </div>
    </div>
  );
}
