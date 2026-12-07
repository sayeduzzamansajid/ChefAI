import "./globals.css";

export const metadata = {
  title: {
    default: "ChefAI — AI-Powered Smart Recipe & Meal Studio",
    template: "%s — ChefAI",
  },
  description:
    "Enter a dish name or list the ingredients sitting in your fridge, and let AI craft a step-by-step recipe with nutrition facts.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-stone-50 text-stone-800 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
