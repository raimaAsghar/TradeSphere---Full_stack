import React from "react";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <p style={{ padding: "1rem" }}>Loading session...</p>;
  }

  if (!user) {
    const flash = encodeURIComponent("You should be logged in to view dashboard.");
    window.location.href = `http://localhost:3000/signup?flash=${flash}`;
    return null;
  }

  return children;
};

export default ProtectedRoute;
