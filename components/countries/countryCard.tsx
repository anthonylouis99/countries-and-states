import { Country } from "@/types/country";

interface CountryCardProps {
  country: Country;
  onClick?: (country: Country) => void;
}

export default function CountryCard({
  country,
  onClick,
}: CountryCardProps) {
  return (
    <div
      onClick={() => onClick?.(country)}
      className="cursor-pointer rounded-2xl bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          {country.countryName}
        </h2>

        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
          {country.countryName==="Global"?country.currencyIcon: country.flag}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-2 text-sm text-gray-600">
        <p>
          <span className="font-medium">Currency:</span>{" "}
          {country.currency}
        </p>

        <p>
          <span className="font-medium">country code:</span>{" "}
          {country.countryCode}
        </p>
      </div>
    </div>
  );
}