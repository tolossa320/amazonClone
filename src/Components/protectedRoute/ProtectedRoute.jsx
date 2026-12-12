import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { DataContext } from "../dataProvider/DataProvider";

function ProtectedRoute({ children, redirect, msg }) {
  const { state } = useContext(DataContext);
  return state.user ? (
    children
  ) : (
    <Navigate
      to="/auth"
      state={{
        msg,
        redirect,
      }}
    />
  );
}

export default ProtectedRoute;
