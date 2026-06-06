import { Card, CardContent } from "@/components/ui/card";
import {
  Shield, Database, Target, Scale, Users, Clock, Lock,
  FileText, Eye, Share2
} from "lucide-react";

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center justify-center gap-2 mb-3">
            <Shield className="w-8 h-8 text-[#0A4D2E]" />
            Politica de Privacidad
          </h1>
          <p className="text-[#5A7062]">Ultima actualizacion: junio 2026</p>
        </div>

        {/* 1. Datos que recopilamos */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Database className="w-5 h-5 text-[#3B82F6]" />
              1. Datos que Recopilamos
            </h2>
            <ul className="space-y-3">
              {[
                { icon: <Users className="w-4 h-4 text-[#1B7A4E]" />, text: "Datos de registro: nombre completo, correo electronico, numero de telefono, pais de residencia." },
                { icon: <FileText className="w-4 h-4 text-[#FF6B35]" />, text: "Datos de identidad: documento de identidad (solo solicitado al momento del cobro de premios)." },
                { icon: <CreditCard className="w-4 h-4 text-[#1B7A4E]" />, text: "Datos de pago: procesados directamente por nuestro proveedor de pagos certificado. No almacenamos datos de tarjetas." },
                { icon: <Target className="w-4 h-4 text-[#FFD700]" />, text: "Datos de uso: predicciones realizadas, historial de partidos, puntuaciones, actividad en la plataforma." },
                { icon: <Eye className="w-4 h-4 text-[#8BA396]" />, text: "Datos tecnicos: direccion IP, tipo de dispositivo, navegador, sistema operativo (para seguridad y prevencion de fraude)." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#5A7062]">
                  <span className="shrink-0 mt-0.5">{item.icon}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* 2. Finalidad */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-[#FF6B35]" />
              2. Finalidad del Tratamiento
            </h2>
            <ul className="space-y-2 text-[#5A7062]">
              {[
                "Gestion del registro y participacion en el juego.",
                "Procesamiento de pagos y distribucion de premios.",
                "Prevencion de fraude y verificacion de identidad.",
                "Comunicaciones relacionadas con la plataforma (resultados, ganadores, actualizaciones).",
                "Cumplimiento de obligaciones legales.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#1B7A4E] font-bold mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* 3. Base legal */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Scale className="w-5 h-5 text-[#8BA396]" />
              3. Base Legal
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              El tratamiento de datos se basa en: (a) la ejecucion del contrato de participacion aceptado
              por el usuario al registrarse; (b) el cumplimiento de obligaciones legales; (c) el interes
              legitimo de la plataforma en prevenir el fraude.
            </p>
          </CardContent>
        </Card>

        {/* 4. Comparticion */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Share2 className="w-5 h-5 text-[#3B82F6]" />
              4. Comparticion de Datos
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              <strong className="text-[#1A2B1E]">No vendemos ni cedemos datos personales a terceros con fines comerciales.</strong>{" "}
              Podemos compartir datos unicamente con:
            </p>
            <ul className="space-y-2 mt-3 text-[#5A7062]">
              <li className="flex items-start gap-2">
                <span className="text-[#1B7A4E] font-bold">•</span>
                <span>Proveedores de servicios esenciales (procesadores de pago, servidores en la nube).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#1B7A4E] font-bold">•</span>
                <span>Cuando sea requerido por autoridades legales competentes.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#1B7A4E] font-bold">•</span>
                <span>En caso de fusion o adquisicion de la empresa.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 5. Retencion */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#3B82F6]" />
              5. Retencion de Datos
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Los datos de cuenta se conservan durante la vigencia de la cuenta y hasta{" "}
              <strong className="text-[#1A2B1E]">5 anos despues de su cierre</strong>, segun lo exijan las obligaciones fiscales
              y legales aplicables. Los datos tecnicos de seguridad se retienen por 12 meses.
            </p>
          </CardContent>
        </Card>

        {/* 6. Derechos del usuario */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-[#FF6B35]" />
              6. Derechos del Usuario
            </h2>
            <p className="text-[#5A7062] mb-3">
              El usuario puede en cualquier momento:
            </p>
            <ul className="space-y-2 text-[#5A7062]">
              {[
                "Acceder a sus datos personales.",
                "Solicitar su rectificacion.",
                "Solicitar su eliminacion (salvo obligaciones legales vigentes).",
                "Oponerse a ciertos tratamientos.",
                "Solicitar la portabilidad de sus datos.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#FFD700] mt-0.5">★</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-[#5A7062] mt-4">
              Para ejercer estos derechos, escribir a{" "}
              <strong className="text-[#1A2B1E]">privacidad@orbe-global.com</strong>.
            </p>
          </CardContent>
        </Card>

        {/* 7. Seguridad */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Lock className="w-5 h-5 text-[#1B7A4E]" />
              7. Seguridad
            </h2>
            <p className="text-[#5A7062] mb-3">
              Implementamos medidas tecnicas y organizativas adecuadas:
            </p>
            <ul className="space-y-2 text-[#5A7062]">
              {[
                "Cifrado TLS en transito.",
                "Cifrado en reposo para datos sensibles.",
                "Controles de acceso por roles.",
                "Auditorias de seguridad periodicas.",
                "Procedimientos de respuesta ante incidentes.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-[#1B7A4E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Inline component needed for the icon
function CreditCard({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}
