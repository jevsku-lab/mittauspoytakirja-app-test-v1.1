/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  safelist: [
    "min-h-screen","flex","items-center","justify-center","p-4",
    "w-full","max-w-md","rounded-2xl","border","bg-white","p-6","shadow",
    "text-4xl","font-bold","text-center","mt-2","text-base","text-slate-600",
    "block","text-sm","font-medium","text-slate-700",
    "mt-1","rounded-lg","border-slate-300","px-4","py-3",
    "focus:border-blue-500","focus:ring-blue-500",
    "w-full","rounded-lg","bg-blue-600","text-white","hover:bg-blue-700",
    "focus:outline-none","focus:ring-2","focus:ring-offset-2","focus:ring-blue-500"
  ],
  theme: { extend: {} },
  plugins: [],
};
