import { useContext } from "react";
import AuthContext from "../context/AuthContext";

export const useAuth = () => {
  const response =  useContext(AuthContext);
  return response;
};
