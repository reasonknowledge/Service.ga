import { motion } from "motion/react"
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
  DarkThemeToggle,
} from "flowbite-react"
import { Link, useLocation } from "react-router-dom"

const linkClass =
  "block py-2 pr-4 pl-3 md:p-0 border-b border-gray-100 md:border-0 text-gray-700 hover:bg-gray-50 md:hover:bg-transparent md:hover:text-blue-700"
const activeClass =
  "block py-2 pr-4 pl-3 md:p-0 border-b border-gray-100 md:border-0 text-blue-700 bg-gray-50 md:bg-transparent"

export function Navigation() {
  const location = useLocation()
  const isActive = (path: string) => location.pathname === path

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Navbar fluid rounded className="border-b p-3">
      <NavbarBrand as={Link} href="/" className="mr-auto">
        <img
          src="src/assets/react.svg"
          className="mr-3 h-6 sm:h-8"
          alt="Flowbite React Logo"
        />
        <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
          Flowbite React
        </span>
      </NavbarBrand>
      <div className="flex md:order-2 items-center gap-2">
        <DarkThemeToggle />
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
          Account
        </Link>
        <Link
          to="/login"
          className={isActive("/login") ? activeClass : linkClass}
        >
          Login
        </Link>
      </NavbarCollapse>
      </Navbar>
    </motion.div>
  )
}
