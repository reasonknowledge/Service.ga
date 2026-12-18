import { BrowserRouter, Route, Routes } from "react-router-dom"

import { Signup } from "@/pages/signup"
import { SignupUser } from "@/pages/signup-user"
import { NotFound } from "@/pages/not-found"
import { Layout } from "@/Layout"
import { Home } from "./pages/home"
import { Services } from "./pages/services"
import { ServicePlus } from "./pages/serviceplus"
import { AgentProfile } from "./pages/agentProfile"
import { Booking } from "./pages/booking"
import { About } from "./pages/about"
import { Account } from "./pages/account"
import { CategoryPage } from "./pages/category"
import { ProfessionalCardPreview } from "./pages/professional-card-preview"
import { Management } from "./pages/management"
import { Signin } from "#pages/signin.tsx"
import { ForgotPassword } from "@/pages/forgot-password"
import { ResetPassword } from "@/pages/reset-password"
import { VerifyEmail } from "@/pages/verify-email"
import { Toaster } from "@/components/ui/sonner"
import { AuthProvider } from "@/components/auth/AuthContext"
import { RequireAuth } from "@/components/auth/RequireAuth"
import { RequireAdmin } from "@/components/auth/RequireAdmin"
import { AdminSignin } from "@/pages/admin-signin"
import { AdminInvitation } from "@/pages/admin-invitation"

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster />
        <Routes>
          <Route path="/signin" element={<Signin />} />
          <Route path="/admin/signin" element={<AdminSignin />} />
          <Route path="/admin-invitation" element={<AdminInvitation />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signup-user" element={<SignupUser />} />
          <Route path="/professional-register" element={<Signup />} />
          <Route
            path="*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/serviceplus" element={<ServicePlus />} />
                  <Route
                    path="/professional-card-preview"
                    element={<ProfessionalCardPreview />}
                  />
                  <Route path="/professional" element={<AgentProfile />} />
                  <Route path="/professional/:id" element={<AgentProfile />} />
                  <Route
                    path="/services/category/:categoryId"
                    element={<CategoryPage />}
                  />
                  <Route path="/services/:id" element={<AgentProfile />} />
                  <Route path="/booking/:agentId" element={<Booking />} />
                  <Route path="/about" element={<About />} />
                  <Route
                    path="/management"
                    element={
                      <RequireAdmin>
                        <Management />
                      </RequireAdmin>
                    }
                  />
                  <Route
                    path="/account"
                    element={
                      <RequireAuth>
                        <Account />
                      </RequireAuth>
                    }
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
