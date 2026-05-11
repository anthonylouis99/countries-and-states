import { Country } from "@/types/country";
import CountryCard from "./countryCard";

interface CountryGridProps {
  countries: Country[];
  onSelectCountry?: (country: Country) => void;
}

export default function CountryGrid({
  countries,
  onSelectCountry,
}: CountryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {countries.map((country,index) => (
        <CountryCard
          key={index}
          country={country}
          onClick={onSelectCountry}
        />
      ))}
    </div>
  );
}