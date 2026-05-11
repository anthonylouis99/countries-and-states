"use client";

import { useState ,useEffect} from "react";
import { useI18n } from "@/context/I18nContext";
import { useCountries } from "@/hooks/useCountries";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import { ITEMS_PER_PAGE } from "@/lib/constants";
import CountrySearch from "@/components/countries/countrySearch";
import CountryGrid from "@/components/countries/countryGrid";
import CountryModal from "@/components/countries/countryModal";
import LoadingState from "@/components/states/loadingState";
import ErrorState from "@/components/states/ErrorState";
import EmptyState from "@/components/states/EmptyState";
import { BiArrowBack } from "react-icons/bi";
import Link from "next/link";
import { Country } from "@/types/country";
import { Language } from "@/lib/i18n";


export default function CountriesPage() {
  const words = [
    "Countries",
    "Pays",
    "Länder",
  ];
   const languages: {
    code: Language;
    label: string;
  }[] = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
    { code: "de", label: "DE" },
  ];


const { countries, loading, error, refetch } = useCountries();
 const { t, lang, setLang } = useI18n();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);


  const [selectedCountry, setSelectedCountry] =
    useState<Country | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredCountries = countries.filter((country) => {
    const query = debouncedSearch.toLowerCase();

    return (
      country?.countryName?.toLowerCase().includes(query) ||
      country?.countryCode?.toLowerCase().includes(query) ||
      country.currency?.toLowerCase().includes(query)
    );
  });

  const {
    currentPage,
    totalPages,
    paginatedData,
    nextPage,
    prevPage,
  } = usePagination({
    data: filteredCountries,
    itemsPerPage: ITEMS_PER_PAGE,
  });
  const [index, setIndex] = useState(0);

  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (loading) return <LoadingState />;

  if (error)
    return (
      <ErrorState
        message="Failed to load countries"
        onRetry={refetch}
      />
    );

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
       <div className="mb-6 flex items-center justify-between gap-4">
  
  {/* Left: Back button */}
  <Link
    href="/"
    className="flex items-center gap-2 rounded-full bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300"
  >
    <BiArrowBack />
    {t("backHome")}
  </Link>

  {/* Right: Language switcher */}
  <div className="flex items-center gap-2 rounded-full bg-white p-1 shadow-sm">
    {languages.map((language) => (
      <button
        key={language.code}
        onClick={() => setLang(language.code)}
        className={`
          rounded-full px-3 py-1 text-sm font-medium transition
          ${
            lang === language.code
              ? "bg-black text-white"
              : "text-gray-600 hover:bg-gray-100"
          }
        `}
      >
        {language.label}
      </button>
    ))}
  </div>
</div>
       
          <h1
      className={`
        mb-6 text-3xl font-bold text-gray-800
        transition-all duration-300 ease-in-out
        ${fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
      `}
    >
      {words[index]}
    </h1>


       
        <CountrySearch value={search} onChange={setSearch} />

       
        {filteredCountries.length === 0 ? (
          <EmptyState message={t("empty")} />
        ) : (
          <>
           
            <CountryGrid
              countries={paginatedData}
              onSelectCountry={(country) => {
                setSelectedCountry(country);
                setIsModalOpen(true);
              }}
            />

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
              >
                {t("previous")}
              </button>

              <span className="text-sm text-gray-600">
                {t("page")} {currentPage} {t("of")} {totalPages}
              </span>

              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
              >
                {t("next")}
              </button>
            </div>
          </>
        )}

        <CountryModal
          country={selectedCountry}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </main>
  );
}