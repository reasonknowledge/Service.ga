import { Mail, Phone, MapPin } from "lucide-react"

import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"

const footerLinks = {
  services: [
    { name: "Services", href: "/services" },
    { name: "Électricité", href: "/services/category/electrician" },
    { name: "Plomberie", href: "/services/category/plumber" },
    { name: "Peinture", href: "/services/category/painter" },
    { name: "Jardinage", href: "/services/category/gardener" },
    { name: "Nettoyage", href: "/services/category/cleaner" },
    { name: "Transport", href: "/services/category/driver" },
    { name: "Garde d'enfants", href: "/services/category/nanny" },
    { name: "Autres services", href: "/services/category/other" },
  ],
  company: [
    { name: "À propos", href: "/about" },
    { name: "Mon compte", href: "/account" },
    { name: "Connexion", href: "/signin" },
    { name: "Inscription", href: "/signup" },
  ],
  support: [
    { name: "Contact", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Mentions légales", href: "#" },
    { name: "Confidentialité", href: "#" },
  ],
}

const socialLinks = [
  { icon: FaFacebook, href: "#" },
  { icon: FaTwitter, href: "#" },
  { icon: FaInstagram, href: "#" },
  { icon: FaLinkedin, href: "#" },
]

export function Footer() {
  return (
    <footer className="dark:bg-footer bg-footer text-gray-900 dark:text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="mb-4 text-2xl font-bold">Services.ga</h3>
            <p className="mb-4 text-gray-600 dark:text-gray-400">
              Trouvez les meilleurs professionnels près de chez vous. Simple,
              rapide et fiable.
            </p>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="mb-4 font-semibold">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 font-semibold">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <Mail className="mr-2 h-4 w-4" />
                <span>contact@services.ga</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <Phone className="mr-2 h-4 w-4" />
                <span>+33 1 234 567 890</span>
              </div>
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <MapPin className="mr-2 h-4 w-4" />
                <span>Paris, France</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex justify-center space-x-6">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              aria-label={`Social media link ${index + 1}`}
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-gray-300 pt-8 text-center text-gray-600 dark:border-gray-800 dark:text-gray-400">
          <p>&copy; 2024 Services.ga. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
