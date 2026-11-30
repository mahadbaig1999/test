import axios from "axios";

const FALLBACK_URL = "https://fakestoreapi.com";
const BASE_URL = (process.env.REACT_APP_API_URL || FALLBACK_URL).trim();

export const callAPI = async (method, endpoint, data = null) => {
  if (!BASE_URL) {
    throw new Error("REACT_API is not set");
  }

  const cleanBase = BASE_URL.replace(/\/+$/, "");
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  try {
    const response = await axios({
      url: `${cleanBase}${cleanEndpoint}`,
      method,
      data,
    });
    return response.data;
  } catch (err) {
    throw err.response || err;
  }
};
