export function getToken() {
  let token = localStorage.getItem("token");

  // API inactive → mock login
  if (!token) {
    token = "mock_token_12345";
    localStorage.setItem("token", token);
  }

  return token;
}
