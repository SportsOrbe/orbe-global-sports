import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "@/hooks/useTranslation";
import {
  Menu, X, Globe, LogOut, User, Shield,
  Home, Users, Calendar, BarChart3, Swords, Flag,
  CreditCard, Gavel,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CookieBanner from "./CookieBanner";

const navLinks = [
  { path: "/", label: "nav.home", icon: Home },
  { path: "/pools", label: "nav.pools", icon: Users },
  { path: "/predictions", label: "nav.predictions", icon: Swords },
  { path: "/leaderboard", label: "nav.leaderboard", icon: BarChart3 },
  { path: "/fixtures", label: "nav.fixtures", icon: Calendar },
  { path: "/teams", label: "nav.teams", icon: Flag },
  { path: "/groups", label: "nav.groups", icon: Flag },
  { path: "/reglas", label: "nav.rules", icon: Gavel },
  { path: "/pricing", label: "nav.pricing", icon: CreditCard },
];

const languages: { code: "es" | "en"; flag: string; name: string }[] = [
  { code: "es", flag: "🇪🇸", name: "Español" },
  { code: "en", flag: "🇬🇧", name: "English" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { locale, setLocale, t } = useTranslation();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdmin = user?.role === "admin";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF9]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0A1F14]/95 backdrop-blur-md border-b border-[#1B7A4E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img src="/trophy.png" alt="WC2026" className="w-8 h-8 object-contain" />
              <span className="text-white font-bold text-lg hidden sm:block">
                WC2026 <span className="text-[#FFD700]">Pool</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-[#1B7A4E] text-white"
                        : "text-gray-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {/* @ts-ignore */}
                    <span>{t[link.label.split(".")[0]][link.label.split(".")[1]]}</span>
                  </Link>
                );
              })}
              {isAdmin && (
                <Link
                  to="/admin"
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    location.pathname === "/admin"
                      ? "bg-[#1B7A4E] text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  Admin
                </Link>
              )}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Language selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-white/10">
                    <Globe className="w-4 h-4 mr-1" />
                    <span className="text-xs">{locale.toUpperCase()}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-[#0A1F14] border-[#1B7A4E]/30">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setLocale(lang.code)}
                      className={`text-gray-200 hover:bg-[#1B7A4E] cursor-pointer ${locale === lang.code ? "bg-[#1B7A4E]/50" : ""}`}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Auth */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-white/10">
                      {user?.avatar ? (
                        <img src={user.avatar} alt="" className="w-6 h-6 rounded-full mr-2" />
                      ) : (
                        <User className="w-4 h-4 mr-1" />
                      )}
                      <span className="text-xs max-w-[80px] truncate">{user?.name || "User"}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-[#0A1F14] border-[#1B7A4E]/30">
                    <DropdownMenuItem asChild className="text-gray-200 hover:bg-[#1B7A4E] cursor-pointer">
                      <Link to="/profile" className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {t.nav.profile}
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <DropdownMenuItem asChild className="text-gray-200 hover:bg-[#1B7A4E] cursor-pointer">
                        <Link to="/admin" className="flex items-center">
                          <Shield className="w-4 h-4 mr-2" />
                          {t.nav.admin}
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={logout} className="text-red-400 hover:bg-red-900/30 cursor-pointer">
                      <LogOut className="w-4 h-4 mr-2" />
                      {t.nav.logout}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/login">
                  <Button size="sm" className="bg-[#FF6B35] hover:bg-[#E55A2B] text-white font-semibold">
                    {t.nav.login}
                  </Button>
                </Link>
              )}

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden text-gray-300 hover:text-white hover:bg-white/10"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0A1F14] border-t border-[#1B7A4E]/30 px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? "bg-[#1B7A4E] text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {/* @ts-ignore */}
                  {t[link.label.split(".")[0]][link.label.split(".")[1]]}
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10"
              >
                <Shield className="w-4 h-4" />
                Admin
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0A1F14] border-t border-[#1B7A4E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <img src="/trophy.png" alt="WC2026" className="w-8 h-8 object-contain" />
                <span className="text-white font-bold text-lg">
                  WC2026 <span className="text-[#FFD700]">Pool</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-2">{t.footer.tagline}</p>
              <p className="text-[#FFD700] text-sm font-medium">{t.footer.hosts}</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-3">{t.footer.quickLinks}</h4>
              <div className="space-y-2">
                {[
                  { to: "/", label: t.nav.home },
                  { to: "/predictions", label: t.nav.predictions },
                  { to: "/leaderboard", label: t.nav.leaderboard },
                  { to: "/pricing", label: t.nav.pricing },
                ].map((link) => (
                  <Link key={link.to} to={link.to} className="block text-gray-400 hover:text-[#FFD700] text-sm transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-white font-semibold mb-3">{t.footer.resources}</h4>
              <div className="space-y-2">
                {[
                  { to: "/fixtures", label: t.nav.fixtures },
                  { to: "/teams", label: t.nav.teams },
                  { to: "/groups", label: t.groups.title },
                  { to: "/rules", label: t.nav.rules },
                ].map((link) => (
                  <Link key={link.to} to={link.to} className="block text-gray-400 hover:text-[#FFD700] text-sm transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-semibold mb-3">{t.footer.legal}</h4>
              <div className="space-y-2">
                <Link to="/terminos" className="block text-gray-400 hover:text-[#FFD700] text-sm transition-colors">
                  Terminos de Servicio
                </Link>
                <Link to="/privacidad" className="block text-gray-400 hover:text-[#FFD700] text-sm transition-colors">
                  Politica de Privacidad
                </Link>
                <Link to="/cookies" className="block text-gray-400 hover:text-[#FFD700] text-sm transition-colors">
                  Politica de Cookies
                </Link>
                <Link to="/reglas" className="block text-gray-400 hover:text-[#FFD700] text-sm transition-colors">
                  Reglamento Oficial
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-[#1B7A4E]/20 mt-8 pt-6 text-center">
            <p className="text-gray-500 text-sm">
              &copy; 2026 Orbe Global - Pozo Mundialista. {t.footer.rights}
            </p>
            <p className="text-gray-600 text-xs mt-1">
              FIFA World Cup 2026 es una marca registrada de FIFA. Este sitio no esta afiliado oficialmente con FIFA.
            </p>
          </div>
        </div>
      </footer>

      {/* Cookie Banner */}
      <CookieBanner />
    </div>
  );
}
