import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx"; 
import LoginPage from "../pages/LoginPage.jsx";
import SignupPage from "../pages/SignupPage.jsx";
import ForgotPasswordPage from"../pages/ForgotPasswordPage.jsx";
import SurveysPage from "../pages/SurveysPage.jsx";
import FillSurveyPage from "../pages/FillSurveyPage.jsx";
import SurveyResultsPage from "../pages/SurveyResultsPage.jsx";
import AddSurveyPage from "../pages/AddSurveyPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
  },
  {
    path: "/login",
    element: <LoginPage />, 
  },
  {
    path: "/signup", 
    element: <SignupPage />, 
  },
  {
    path: "/forgot-password", 
    element: <ForgotPasswordPage />, 
  },
  {
    path: "all-surveys/",
    element: <SurveysPage />,
  },
  {
    path: "/survey/:id/fill", 
    element: <FillSurveyPage />, 
  },
  {
    path: "/survey/:id/results", 
    element: <SurveyResultsPage />, 
  },
  {
    path: "/add-survey",
    element: <AddSurveyPage />,
  },
  
]);

const Routes = () => <RouterProvider router={router} />;
export default Routes;