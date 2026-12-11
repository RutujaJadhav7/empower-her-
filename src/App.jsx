
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";

import LanguagePage from "./pages/LanguagePage";
import TutorialPage from "./pages/TutorialPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import LearningPage from "./pages/LearningPage";
import LearningTopicPage from "./pages/LearningTopicPage";
import BusinessIdeasPage from "./pages/BusinessIdeasPage";
import SchemesPage from "./pages/SchemesPage";
import SchemeDetailsPage from "./pages/SchemeDetailsPage";
import RightsPage from "./pages/RightsPage";
import VoiceAssistantPage from "./pages/VoiceAssistantPage";

// Protect the tutorial page
function TutorialGuard() {
  const isRegistered =
    localStorage.getItem("isRegistered") === "true";

  if (isRegistered) {
    return <Navigate to="/home" replace />;
  }

  return <TutorialPage />;
}

// Protect the registration page
function RegistrationGuard() {
  const isRegistered =
    localStorage.getItem("isRegistered") === "true";

  const tutorialCompleted =
    localStorage.getItem("onboardingTutorialCompleted") === "true";

  if (isRegistered) {
    return <Navigate to="/home" replace />;
  }

  if (!tutorialCompleted) {
    return <Navigate to="/tutorial" replace />;
  }

  return <RegisterPage />;
}

// Protect the home page and features
function ProtectedRoute({ children }) {
  const isRegistered =
    localStorage.getItem("isRegistered") === "true";

  if (!isRegistered) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Language selection */}
        <Route path="/" element={<LanguagePage />} />

        {/* Mandatory tutorial */}
        <Route
          path="/tutorial"
          element={<TutorialGuard />}
        />

        {/* Registration */}
        <Route
          path="/register"
          element={<RegistrationGuard />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* Home */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        {/* Learning */}
        <Route
          path="/learning"
          element={
            <ProtectedRoute>
              <LearningPage />
            </ProtectedRoute>
          }
        />

        {/* Learning topic (question + lesson + video) */}
        <Route
          path="/learning/:id"
          element={
            <ProtectedRoute>
              <LearningTopicPage />
            </ProtectedRoute>
          }
        />

        {/* Business Ideas */}
        <Route
          path="/business"
          element={
            <ProtectedRoute>
              <BusinessIdeasPage />
            </ProtectedRoute>
          }
        />

        {/* Government Schemes */}
        <Route
          path="/schemes"
          element={
            <ProtectedRoute>
              <SchemesPage />
            </ProtectedRoute>
          }
        />

        {/* Scheme Details */}
        <Route
          path="/schemes/:id"
          element={
            <ProtectedRoute>
              <SchemeDetailsPage />
            </ProtectedRoute>
          }
        />

        {/* Women's Rights */}
        <Route
          path="/rights"
          element={
            <ProtectedRoute>
              <RightsPage />
            </ProtectedRoute>
          }
        />

        {/* Voice Assistant */}
        <Route
          path="/voice"
          element={
            <ProtectedRoute>
              <VoiceAssistantPage />
            </ProtectedRoute>
          }
        />

        {/* Invalid routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
