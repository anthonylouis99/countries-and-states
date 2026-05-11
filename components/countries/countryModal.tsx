import { motion, AnimatePresence } from "framer-motion";
import { Country } from "@/types/country";
import { useI18n } from "@/context/I18nContext";

export default function CountryModal({
  country,
  isOpen,
  onClose,
}: {
  country: Country | null;
  isOpen: boolean;
  onClose: () => void;
  }) {
  const { t } = useI18n();
  return (
    <AnimatePresence>
      {isOpen && country && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        
          <div className="absolute inset-0" onClick={onClose} />

      
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-lg"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">
                {country.countryName}
              </h2>

              <button onClick={onClose} className="text-gray-500 hover:text-black">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <p><span className="font-medium">{t("countryCode")}:</span> {country.countryCode}</p>
              <p><span className="font-medium">{t("currency")}:</span> {country.currency}</p>
              <p><span className="font-medium">{t("currencyCode")}:</span> {country.currencyCode}</p>
              <p>
                <span className="font-medium">{t("countryFlag")}:</span>{" "}
                {country.countryName === "Global"
                  ? country.currencyIcon
                  : country.flag}
              </p>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={onClose}
                className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-black"
              >
                {t("close")}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}