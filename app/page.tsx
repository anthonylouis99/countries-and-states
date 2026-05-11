

// "use client";

// import Link from "next/link";
// import { useI18n } from "@/context/I18nContext";

// export default function HomePage() {
//   const { t } = useI18n();

//   return (
//     <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4 text-center">
//       <h1 className="mb-4 text-4xl font-bold text-gray-800">
//         {t("appTitle")}
//       </h1>

//       <p className="mb-8 text-gray-600">
//         {t("appSubtitle")}
//       </p>

//       <Link
//         href="/countries"
//         className="rounded-xl bg-black px-6 py-3 text-white hover:bg-gray-800"
//       >
//         {t("next")}
//       </Link>
//     </main>
//   );
// }


"use client";

import Link from "next/link";
import { useI18n } from "@/context/I18nContext";
import { Language } from "@/lib/i18n";

export default function HomePage() {
  const { t, lang, setLang } = useI18n();

  const languages: {
    code: Language;
    label: string;
  }[] = [
    { code: "en", label: "EN" },
    { code: "fr", label: "FR" },
    { code: "de", label: "DE" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4">
      {/* Language Switcher */}
      <div className="absolute right-4 top-4 flex items-center gap-2">
        {languages.map((language) => (
          <button
            key={language.code}
            onClick={() => setLang(language.code)}
            className={`
              rounded-lg px-3 py-1 text-sm font-medium transition
              ${
                lang === language.code
                  ? "bg-black text-white"
                  : "bg-white text-gray-700 hover:bg-gray-200"
              }
            `}
          >
            {language.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-xl text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-800">
          {t("appTitle")}
        </h1>

        <p className="mb-4 text-lg text-gray-600">
          {t("appSubtitle")}
        </p>

        <Link
          href="/countries"
          className="rounded-xl bg-black px-6 py-3 text-white transition hover:bg-gray-800"
        >
          {t("next")}
        </Link>
      </div>
    </main>
  );
}