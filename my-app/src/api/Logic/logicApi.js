import httpClient from "../httpClient";

/**
 * @param {number} surveyId
 */
export const getSurveyResults = async (surveyId) => {
  const response = await httpClient.get(`/Logic/${surveyId}`);
  return response.data;
};