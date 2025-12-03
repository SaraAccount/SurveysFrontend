import React from "react";
import { useParams } from "react-router-dom";

const SurveyResultsPage = () => {
  const { id } = useParams(); 

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Survey Results (ID: {id})</h1>
      <p>This page is currently under construction.</p>
      <button onClick={() => window.location.href = "/"}>Back to Surveys</button>
    </div>
  );
};

export default SurveyResultsPage;