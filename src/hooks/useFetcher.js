import {getToken} from "./useAuth";

export const fetcher = async (url) => {
  const token = getToken();

  // Mock data fallback (API inactive)
  if (url === "/api/products") {
    const data = await import("../data/products.json");
    return data.default;
  }

  return fetch(url, {
    headers: {Authorization: `Bearer ${token}`},
  }).then((r) => r.json());
};
