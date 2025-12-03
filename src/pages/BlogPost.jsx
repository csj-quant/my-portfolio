import { useParams } from "react-router-dom";
import { blogPosts } from "../data/blog";
import SectionHeader from "../components/SectionHeader";

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === Number(id));

  if (!post) return <h2>Post not found.</h2>;

  return (
    <div className="page-container">
      <SectionHeader title={post.title} subtitle={post.date} />
      <div className="blog-content" dangerouslySetInnerHTML={{ __html: marked.parse(post.content) }} />
    </div>
  );
}
