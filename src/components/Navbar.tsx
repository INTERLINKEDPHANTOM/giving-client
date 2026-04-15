import { Link, useLocation } from "react-router-dom";
import { Menu, X, LayoutDashboard } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

const navItems = [
  { label: "Plan Trip", path: "/plan" },
  { label: "Destinations", path: "/destinations" },
  { label: "My Trips", path: "/my-trips" },
  { label: "Creator Studio", path: "/creator-studio" },
  { label: "Travel Map", path: "/travel-map" },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setIsLoggedIn(!!data.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setIsLoggedIn(!!s?.user));
    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-glass">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-lg font-bold tracking-tight text-foreground">
              Kro<span className="text-primary">Travel</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm font-medium transition-colors duration-150"
                style={{
                  color: location.pathname === item.path
                    ? "hsl(var(--foreground))"
                    : "hsl(var(--muted-foreground))",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <Link to="/dashboard">
                  <button className="btn-ghost-glass flex items-center gap-1.5 text-sm py-1.5 px-3">
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Dashboard
                  </button>
                </Link>
                <Link to="/plan">
                  <button className="btn-primary text-sm py-1.5 px-4">Plan a trip</button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/auth">
                  <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5">
                    Log in
                  </button>
                </Link>
                <Link to="/plan">
                  <button className="btn-primary text-sm py-1.5 px-4">Plan a trip</button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-md hover:bg-muted transition-colors"
          >
            {mobileOpen
              ? <X className="w-4 h-4 text-foreground" />
              : <Menu className="w-4 h-4 text-foreground" />
            }
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors"
                style={{
                  background: location.pathname === item.path ? "hsl(var(--muted))" : "transparent",
                  color: location.pathname === item.path ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
                }}
              >
                {item.label}
              </Link>
            ))}

            {isLoggedIn && (
              <Link to="/dashboard" onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
            )}

            <div className="pt-3 space-y-2 border-t border-border mt-2">
              {!isLoggedIn && (
                <Link to="/auth" onClick={() => setMobileOpen(false)}>
                  <button className="w-full btn-ghost-glass py-2.5 text-sm">Log in</button>
                </Link>
              )}
              <Link to="/plan" onClick={() => setMobileOpen(false)}>
                <button className="w-full btn-primary py-2.5 text-sm">Plan a trip</button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
