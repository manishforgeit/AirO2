import { Outlet } from "react-router";
import { Navbar } from "./Navbar";
import { Toaster } from "./ui/sonner";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function Root() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Outlet />
      <WhatsAppFloat />
      <Toaster position="top-right" theme="dark" />
    </div>
  );
}
