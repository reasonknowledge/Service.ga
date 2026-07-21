"use client"

import { useState } from "react"
import { motion } from "motion/react"
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
  DarkThemeToggle,
} from "flowbite-react"
import { Link, useLocation } from "react-router-dom"
import { Logo } from "@/components/ui/Logo"
import { Button } from "@/components/ui/button"
import { SignupDialog } from "@/components/dialogs/SignupDialog"

const linkClass =
  "block py-2 pr-4 pl-3 md:p-0 border-b border-gray-100 md:border-0 text-neutral-600 dark:text-white hover:bg-gray-50 md:hover:bg-transparent md:hover:text-blue-700 dark:md:hover:text-blue-400"
const activeClass =
  "block py-2 pr-4 pl-3 md:p-0 border-b border-gray-100 md:border-0 text-blue-700 dark:text-blue-400 bg-gray-50 md:bg-transparent"

export function Navigation() {
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path
  const [isSignupOpen, setIsSignupOpen] = useState(false)

  return (
    <>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Navbar fluid rounded className="hidden:border-b p-3 sm:border-b">
          <NavbarBrand className="mr-auto">
            <Link to="/">
              <Logo className="h-8" />
            </Link>
          </NavbarBrand>
          <div className="flex items-center gap-2 md:order-2">
            <DarkThemeToggle />
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/signin">
                <Button variant="outline" size="sm">
                  Se connecter
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsSignupOpen(true)}
              >
                S'inscrire
              </Button>
            </div>
            <NavbarToggle />
          </div>
          <NavbarCollapse>
            <Link to="/" className={isActive("/") ? activeClass : linkClass}>
              Home
            </Link>
            <Link
              to="/about"
              className={isActive("/about") ? activeClass : linkClass}
            >
              About
            </Link>
            <Link
              to="/services"
              className={isActive("/services") ? activeClass : linkClass}
            >
              Services
            </Link>
            <Link
              to="/account"
              className={isActive("/account") ? activeClass : linkClass}
            >
              Mon compte
            </Link>
            {/* Mobile only - les boutons d'auth */}
            <div className="mt-2 flex flex-col gap-2 md:hidden">
              <Link to="/signin" className={linkClass}>
                Se connecter
              </Link>
              <button
                onClick={() => setIsSignupOpen(true)}
                className={`text-left ${linkClass}`}
              >
                S'inscrire
              </button>
            </div>
          </NavbarCollapse>
        </Navbar>
      </motion.div>

      <SignupDialog
        isOpen={isSignupOpen}
        onClose={() => setIsSignupOpen(false)}
      />
    </>
  )
}
