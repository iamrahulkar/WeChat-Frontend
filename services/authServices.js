import axios from "axios";
import API_URL from "../constants/apiUrl";

const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.log("error : ", error);
    throw new Error(error?.response?.data?.msg || "Login failed");
  }
};

const register = async (email, password, name) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      email,
      password,
      name,
    });

    console.log

    return response.data;
  } catch (error) {
    console.log("error : ", error);
    throw new Error(error?.response?.data?.msg || "Register failed");
  }
};

export { login, register };
