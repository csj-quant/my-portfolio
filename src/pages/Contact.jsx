import SectionHeader from "../components/SectionHeader";

export default function Contact() {
  return (
    <div className="page-container">
      <SectionHeader title="Contact" subtitle="Let's connect" />

      <div className="contact-section">
        <p>Email: <a href="mailto:chinmay@example.com">chinmay@example.com</a></p>
        <p>LinkedIn: <a href="#">linkedin.com/in/chinmay</a></p>
        <p>GitHub: <a href="#">github.com/chinmay</a></p>
      </div>
    </div>
  );
}
