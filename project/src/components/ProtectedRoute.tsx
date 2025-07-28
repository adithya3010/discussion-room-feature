import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return null; // or a spinner
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

export default ProtectedRoute; 