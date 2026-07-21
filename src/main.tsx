import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ThemeModeScript } from "flowbite-react"
import { ThemeProvider } from "next-themes"

import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeModeScript mode="dark" />
    <ThemeProvider defaultTheme="dark" attribute="class">
      <App />
    </ThemeProvider>
  </StrictMode>
)
