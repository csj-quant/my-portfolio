import { Link } from "react-router-dom";

export default function BlogCard({ id, title, date, summary }) {
  return (
    <div className="blog-card">
      <h3>{title}</h3>
      <p className="blog-date">{date}</p>
      <p className="blog-summary">{summary}</p>

      <Link to={`/blog/${id}`} className="blog-btn">
        Read More →
      </Link>
    </div>
  );
}
