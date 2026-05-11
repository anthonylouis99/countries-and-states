This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# 🌍 Country Explorer App

A multilingual web application that displays detailed information about countries including their names, codes, flags, currencies, and more. The app supports **English, French, and German** using a clean i18n structure.

---

## Features

-  Multi-language support (English, French, German)
- Displays country information:
  - Country name
  - Country code
  - Country ID
  - Currency name
  - Currency code
  - Currency icon
  - Flag
-  Easy language switching
- ⚡ Fast and responsive UI
-  Scalable i18n structure for adding more languages
-  Clean and reusable components

---

##  Tech Stack

- **React / Next.js** (or your framework)
- **TypeScript**
- **Tailwind CSS** (if used)
- **i18n custom implementation**
- Country data API or static dataset

---

##  Project Structure

|App/
│   ├── Countries/
|             |-pages.tsx         
|    ├── globals.css/
|    |layout.tsx       
|components/
|      countries/
|        ├── countryCard.tsx/    # Reuseable UI components
|          ├── countryGrid.tsx/    
|          ├── countryModal.tsx/  
|           ├── countrySearch.   tsx/                                   
|         states/
|               ├── EmptyState.tsx
|               ├── ErrorState.tsx
|               ├── LoadingState.tsx
|            ui/
|              |--button.tsx
|              |--input.tsx
|              |--loading.tsx

|context/
│      ├── I18nContext.tsx        
│
├── hooks/
│   ├── useCountries.ts
│   ├── useDebounce.ts
│   ├── usePagination.ts
|
|  
│
├── lib/
│   ├── axios.ts              
│   ├── constant.ts        
│   ├── i18n.ts 
|   ├── query-clent.ts 
|
├── node_modules                  
│  
│
├── providers/                
│   ├── queryProvider.tsx
│
├──services /                  
│   ├── countries.services.ts
│
├── types/
│   ├── country.ts
│   
│



## Supported Languages

| Language | Code |
|----------|------|
| English  | en   |
| French   | fr   |
| German   | de   |

---
