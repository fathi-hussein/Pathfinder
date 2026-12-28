// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import './globals.css'

// export const metadata = {
//   title: "Pathfinder",
//   description:
//     "Explore tech careers, compare opportunities, and discover the skills and learning paths needed to get started.",
//   verification: {
//     google: "Zp3y7l0aQkLMgzefLqewhizbujwLllVDA41drKtND-U",
//   },
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" className="h-full">
      
//       <body className="min-h-screen flex flex-col bg-slate-50 antialiased" >
//         <Navbar />
//         {children}
//         <Footer/>
//       </body>
//     </html>
//   );
// }

// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import "./globals.css";

// export const metadata = {
//   title: "Pathfinder",
//   description:
//     "Explore tech careers, compare opportunities, and discover the skills and learning paths needed to get started.",
//   verification: {
//     google: "Zp3y7l0aQkLMgzefLqewhizbujwLllVDA41drKtND-U",
//   },
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" className="h-full" suppressHydrationWarning>
//       <head>
//         <script
//           strategy="beforeInteractive"
//           dangerouslySetInnerHTML={{
//             __html: `
//               try {
//                 if (localStorage.getItem("theme") === "dark") {
//                   document.documentElement.classList.add("dark");
//                 }
//               } catch (e) {}
//             `,
//           }}
//         />
//       </head>
//       <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased">
//         <Navbar />
//         {children}
//         <Footer />
//       </body>
//     </html>
//   );
// }

import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "Pathfinder",
  description:
    "Explore tech careers, compare opportunities, and discover the skills and learning paths needed to get started.",
  verification: {
    google: "Zp3y7l0aQkLMgzefLqewhizbujwLllVDA41drKtND-U",
  },
};

const themeScript = `
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}