import httpClient from "../httpClient";

export const getAllSurveys = async () => {
  try {
    const response = await httpClient.get("/Survey");
    return response.data;
  } catch (error) {
    console.error("Failed to fetch surveys:", error);
    throw error;
  }
};

export const getSurveyById = async (id) => {
  const response = await httpClient.get(`/Survey/${id}`);
  return response.data; // מחזיר SurveyDto
};

export const createSurvey = async (surveyDto) => {
  const response = await httpClient.post("/Survey", surveyDto);
  return response.data;
};