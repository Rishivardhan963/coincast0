import { NavLink } from "react-router-dom";

const Header = () => {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Predictions", path: "/predictions" },
    { label: "Markets", path: "/markets" },
    { label: "Analyze", path: "/analyze" },
    { label: "News", path: "/news" },
  ];

  return (
    <header className="sticky top-4 z-50 flex items-center mx-4 lg:mx-8">
      {/* Coincast Logo */}
      <div className="coincast-logo absolute left-4 lg:left-8">
        coincast
      </div>

      {/* Navigation Pill - Centered */}
      <nav className="glass-nav rounded-pill px-6 py-3 glow-subtle mx-auto">
        <div className="flex items-center space-x-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium rounded-pill transition-all duration-300 ${
                  isActive 
                    ? "bg-primary text-primary-foreground glow-white" 
                    : "text-muted-foreground hover:text-foreground hover:bg-hover"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;