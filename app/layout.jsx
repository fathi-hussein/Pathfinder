import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import './globals.css'

export const metadata = {
  title: "Pathfinder",
  description:
    "Explore tech careers, compare opportunities, and discover the skills and learning paths needed to get started.",
  verification: {
    google: "Zp3y7l0aQkLMgzefLqewhizbujwLllVDA41drKtND-U",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      
      <body className="min-h-screen flex flex-col bg-slate-50 antialiased" >
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
