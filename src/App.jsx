import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

export default function App() {
  return window.location.pathname === "/login" ? (
    <LoginPage />
  ) : (
    <LandingPage />
  );
}
