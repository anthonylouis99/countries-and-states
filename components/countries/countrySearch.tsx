import { useI18n } from "@/context/I18nContext";


interface CountrySearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CountrySearch({
 
  value,
  onChange,
}: CountrySearchProps) {
  const { t } = useI18n();

  return (
    <div className="mb-6">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("searchPlaceholder")}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-800"
      />
    </div>
  );
}