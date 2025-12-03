import httpClient from "../httpClient";

/**
 * @param {object} userData - (FirstName, LastName, BornDate, Gender, Sector, City, Email, Password)
 */
export const registerUser = async (userData) => {
  try {
    const response = await httpClient.post("/User/register", userData); 

    return response.data;
  } catch (error) {
    console.error("Registration failed:", error);
    throw error;
  }
};

export const forgotPassword = async (email) => {
  try {
    const response = await httpClient.post("/User/forgot-password", {
      email,
    });

    return response.data;
  } catch (error) {
    console.error("Forgot Password request failed:", error);
    throw error;
  }
};