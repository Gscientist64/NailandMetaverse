import axios from "../api/axiosInstance";
import { storeAuth } from "../api/requestHandler";

const useRefreshToken = () => {
  const refresh = async () => {
    const response = await axios.get("/refresh", {
      withCredentials: true,
    });

    storeAuth((previousToken) => {
      const { access_token } = response.data;
      return { ...previousToken, access_token };
    });
  };
  return refresh;
};

export default useRefreshToken;
