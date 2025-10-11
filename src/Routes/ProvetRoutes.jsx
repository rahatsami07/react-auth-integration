import React, { use } from "react";
import { AuthContext } from "../contexts/authContext";
import { Navigate, useLocation } from "react-router";

const ProvetRoutes = ({ children }) => {
  const { user, loader } = use(AuthContext);
  const location = useLocation();
  console.log(location.pathname);

  if (loader) {
    return <span className="loading loading-bars loading-xl "></span>;
  }

  if (!user) {
    return <Navigate state={location} to="/login"></Navigate>;
  }
  return children;
};

export default ProvetRoutes;
