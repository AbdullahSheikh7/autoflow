import Navbar from "@/components/marketing/navbar";
import Footer from "@/components/marketing/footer";
import React from "react";

const Layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <main className="min-h-screen bg-[#020208] text-white">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
};

export default Layout;
