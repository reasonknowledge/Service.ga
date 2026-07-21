import { Navigation } from "@/components/comons/navbar";
import { Footer } from "./components/sections/Footer";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navigation />
      <main className="flex-1">{children}</main>
      <Footer/>
    </div>
  )
}
