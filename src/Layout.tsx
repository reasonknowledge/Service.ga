import { Footer } from "@/components/comons/footer";
import { Navigation } from "@/components/comons/navbar";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
        <main className="container mx-auto flex-1 px-4 py-8">{children}</main>
      <Footer />
    </div>
  )
}
