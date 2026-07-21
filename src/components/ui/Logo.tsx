
// Proposition 1: Logo moderne avec icône et texte
export const LogoModern = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center space-x-2 ${className}`}>
    <div className="relative">
      {/* Cercle principal */}
      <div className="h-10 w-10 rounded-full bg-linear-to-br from-blue-600 to-purple-600 flex items-center justify-center">
        {/* Lettre S stylisée */}
        <div className="text-white font-bold text-lg">S</div>
      </div>
      {/* Point d'accentuation */}
      <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-gray-900"></div>
    </div>
    <span className="text-xl font-bold text-gray-900 dark:text-white">
      Services.<span className="font-normal text-blue-600 dark:text-blue-400">ga</span>
    </span>
  </div>
)

// Proposition 2: Logo minimaliste avec icône abstraite
export const LogoMinimal = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center space-x-2 ${className}`}>
    {/* Icône abstraite représentant la connexion */}
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18" stroke="url(#gradient)" strokeWidth="2"/>
      <circle cx="15" cy="15" r="3" fill="url(#gradient)"/>
      <circle cx="25" cy="15" r="3" fill="url(#gradient)"/>
      <circle cx="20" cy="25" r="3" fill="url(#gradient)"/>
      <path d="M15 15L25 15M15 15L20 25M25 15L20 25" stroke="url(#gradient)" strokeWidth="1.5"/>
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6"/>
          <stop offset="100%" stopColor="#9333EA"/>
        </linearGradient>
      </defs>
    </svg>
    <span className="text-xl font-light tracking-tight text-gray-900 dark:text-white">
      services.<span className="font-medium">ga</span>
    </span>
  </div>
)

// Proposition 3: Logo avec symbole de service
export const LogoService = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center space-x-2 ${className}`}>
    {/* Symbole de main/professionnel */}
    <div className="h-10 w-10 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7V12C2 16.5 6 20.5 12 22C18 20.5 22 16.5 22 12V7L12 2Z" 
              fill="white" opacity="0.9"/>
        <path d="M9 12L11 14L15 10" 
              stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <div className="flex flex-col">
      <span className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
        Services
      </span>
      <span className="text-sm font-medium text-blue-600 dark:text-blue-400 leading-tight">
        .ga
      </span>
    </div>
  </div>
)

// Proposition 4: Logo élégant avec typographie
export const LogoElegant = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center ${className}`}>
    {/* Lettre S stylisée comme un symbole */}
    <div className="relative mr-3">
      <div className="h-10 w-10 flex items-center justify-center">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z" 
                fill="url(#elegant-gradient)"/>
          <path d="M10 12h12M10 16h8M10 20h6" 
                stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <defs>
            <linearGradient id="elegant-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6"/>
              <stop offset="100%" stopColor="#8B5CF6"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
    <div className="flex flex-col">
      <span className="text-xl font-extralight text-gray-900 dark:text-white tracking-wide">
        SERVICES
      </span>
      <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest">
        GABON
      </span>
    </div>
  </div>
)

// Proposition 5: Logo dynamique avec animation
export const LogoAnimated = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center space-x-2 ${className}`}>
    <div className="relative">
      {/* Cercles animés */}
      <div className="h-10 w-10 rounded-full bg-linear-to-br from-blue-600 to-purple-600 flex items-center justify-center">
        <div className="h-6 w-6 rounded-full bg-white/20 animate-pulse"></div>
      </div>
      {/* Points de connexion animés */}
      <div className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-green-500 animate-ping"></div>
      <div className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full bg-blue-500 animate-ping animation-delay-200"></div>
    </div>
    <span className="text-xl font-bold text-gray-900 dark:text-white">
      Services.<span className="font-light text-blue-600 dark:text-blue-400">ga</span>
    </span>
  </div>
)

// Logo principal par défaut
export const Logo = LogoModern

// Styles pour les animations
const style = document.createElement('style')
style.textContent = `
  .animation-delay-200 {
    animation-delay: 200ms;
  }
`
if (!document.head.querySelector('style[data-logo-animations]')) {
  style.setAttribute('data-logo-animations', 'true')
  document.head.appendChild(style)
}
