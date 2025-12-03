import httpClient from "../httpClient";

export const login = async (email, password) => {
  try {
    const response = await httpClient.post("/Login/login", {
      email,
      password,
    });

    const { token } = response.data;

    localStorage.setItem("authToken", token);

    return token;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};
