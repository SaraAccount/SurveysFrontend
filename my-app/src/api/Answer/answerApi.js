import httpClient from "../httpClient";

export const postAnswer = async (answerDto) => {
  const response = await httpClient.post("/Answer", answerDto);
  return response.data;
};