import AppRouter from "./router/AppRouter";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { loading } = useAuth();

  // Prevent layout flashing before Firebase loads user
  if (loading) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        Loading...
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ minHeight: "80vh" }}>
        <AppRouter />
      </div>
      <Footer />
    </>
  );
}
