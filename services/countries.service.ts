import {api} from "../lib/axios";
export const getCountries = async () => {
  return api.get("/countries");
};