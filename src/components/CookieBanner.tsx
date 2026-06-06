import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookie-consent", "essential-only");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0A1F14]/98 backdrop-blur-md border-t border-[#1B7A4E]/30 p-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
          <div>
            <p className="text-gray-200 text-sm">
              Utilizamos cookies esenciales para el funcionamiento de la plataforma y cookies opcionales
              para mejorar tu experiencia. Puedes gestionar tus preferencias en cualquier momento.
            </p>
            <p className="text-gray-400 text-xs mt-1">
              <Link to="/cookies" className="text-[#1B7A4E] hover:underline">Ver Politica de Cookies</Link>
              {" · "}
              <Link to="/privacidad" className="text-[#1B7A4E] hover:underline">Politica de Privacidad</Link>
            </p>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReject}
            className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white text-xs"
          >
            Solo Esenciales
          </Button>
          <Button
            size="sm"
            onClick={handleAccept}
            className="bg-[#1B7A4E] hover:bg-[#145C3A] text-white text-xs"
          >
            Aceptar Todas
          </Button>
        </div>
      </div>
    </div>
  );
}
