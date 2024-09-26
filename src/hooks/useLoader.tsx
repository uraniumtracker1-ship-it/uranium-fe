import { useContext } from "react";
import LoaderContext from "../context/LoaderContext";

export const useLoader = () => {
  const response =  useContext(LoaderContext);
  return response;
};
