export function getToken(){
  try {
    // Try the keys used across the app; pick the first that exists
    return (
      localStorage.getItem("USER_TOKEN") ||
      localStorage.getItem("NAILAND_TOKEN") ||
      localStorage.getItem("token") ||
      localStorage.getItem("jwt") ||
      ""
    );
  } catch {
    return "";
  }
}
