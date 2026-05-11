import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { Country } from "@/types/country";

async function fetchCountries(): Promise<Country[]> {


  const res = await api.get("/countries");
const data = res.data?.data || res.data;

  return Array.isArray(data) ? data : [];

// Simulate network delay

// await new Promise((resolve) => setTimeout(resolve, 2000));

//   const response = await api.get("/countries");
//   const data = response.data?.data || response.data;

//   return Array.isArray(data) ? data : [];
}

export function useCountries() {
  const {
    data: countries = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["countries"],
    queryFn: fetchCountries,
  });

  return {
    countries,
    loading: isLoading,
    error: isError,
    refetch,
  };
}