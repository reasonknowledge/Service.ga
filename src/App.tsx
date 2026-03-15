import { BrowserRouter, Route, Routes } from "react-router-dom"

import { Signup } from "@/pages/signup"
import { NotFound } from "@/pages/not-found"
import { Layout } from "@/Layout"
import { Home } from "./pages/home"
import { Services } from "./pages/services"
import { AgentProfile } from "./pages/agentProfile"
import { Booking } from "./pages/booking"
import { About } from "./pages/about"
import { Account } from "./pages/account"
import { Signin } from "./pages/signin"


export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<AgentProfile />} />
          <Route path="/booking/:agentId" element={<Booking />} />
          <Route path="/about" element={<About />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Signin />} />
          <Route path="/register" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
