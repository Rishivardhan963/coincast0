// In this static header we avoid a dependency on a separate component
// to keep this package self-contained.

const Header = () => {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Predictions", path: "/predictions" },
    { label: "Markets", path: "/markets" },
    { label: "Analyze", path: "/analyze" },
    { label: "News", path: "/news" },
  ];

  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';

  return (
    <header className="sticky top-4 z-50 flex items-center mx-4 lg:mx-8">
  {/* Trade Hub Logo */}
      <a
        href="/"
        aria-label="Go to homepage"
        className="absolute left-4 lg:left-8 flex items-center gap-2 group select-none cursor-pointer z-10"
      >
  <svg
    width="34"
    height="34"
    viewBox="0 0 34 34"
    className="drop-shadow-[0_0_6px_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-[1.03]"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0%" stopColor="#7C4DFF" />
        <stop offset="100%" stopColor="#00D1FF" />
      </linearGradient>
    </defs>
    <circle cx="17" cy="17" r="15" fill="url(#g)" />
  </svg>
  <div className="tradehub-logo transition-opacity duration-300 group-hover:opacity-90">Trade Hub</div>
      </a>

      {/* Navigation Pill - Centered */}
      <nav className="bg-white/10 backdrop-blur-md border border-white/20 
                     hover:bg-white/20 hover:border-white/30 
                     transition-all duration-500 rounded-full 
                     shadow-2xl shadow-black/25
                     px-6 py-3 mx-auto">
        <div className="flex items-center space-x-6">
          {navItems.map((item) => {
            const isActive = item.path === currentPath;
            return (
              <a
                key={item.path}
                href={item.path}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  isActive ? "bg-white/20 text-white glow-white" : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
};

export default Header;