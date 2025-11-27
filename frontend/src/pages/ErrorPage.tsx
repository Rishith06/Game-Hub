import React from "react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import Navbar from "../components/Navbar";

const ErrorPage = () => {
  const err = useRouteError();
  return (
    <>
      <Navbar />
      <p>{isRouteErrorResponse(err) ? "Fuck" : "Suck"}</p>;
    </>
  );
};

export default ErrorPage;
