/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  safelist: [
    "min-h-screen","max-w-md","max-w-5xl","mx-auto","px-4","py-16",
    "grid","md:grid-cols-2","gap-8",
    "rounded-2xl","rounded-lg","border","border-gray-200","dark:border-gray-700",
    "bg-white","dark:bg-gray-900","dark:bg-gray-950","text-gray-900","dark:text-gray-100",
    "text-gray-600","dark:text-gray-300","text-2xl","text-3xl","font-bold","text-center",
    "w-full","px-3","py-2","bg-gray-900","text-white","dark:bg-white","dark:text-gray-900",
    "shadow-sm","h-14","backdrop-blur","inline-flex","items-center","justify-between","gap-2","gap-5",
    "relative","transition","h-6","w-11","h-5","w-5","transform","rounded-full","bg-gray-300","dark:bg-gray-700",
    "translate-x-6","translate-x-1","ml-2"
  ],
  theme: { extend: {} },
  plugins: [],
}
