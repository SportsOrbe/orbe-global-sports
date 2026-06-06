import { Card, CardContent } from "@/components/ui/card";
import { FileText, CheckCircle, User, CreditCard, Clock, Gavel, AlertTriangle, RefreshCw } from "lucide-react";

export default function Terminos() {
  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center justify-center gap-2 mb-3">
            <FileText className="w-8 h-8 text-[#0A4D2E]" />
            Terminos de Servicio
          </h1>
          <p className="text-[#5A7062]">Ultima actualizacion: junio 2026</p>
        </div>

        {/* 1. Aceptacion */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <CheckCircle className="w-5 h-5 text-[#1B7A4E]" />
              1. Aceptacion de los Terminos
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Al registrarse y participar en el Pozo Mundialista, el usuario acepta integamente estos
              Terminos de Servicio. Si no esta de acuerdo con alguna de estas condiciones, debe abstenerse
              de usar la plataforma.
            </p>
          </CardContent>
        </Card>

        {/* 2. Elegibilidad */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-[#FF6B35]" />
              2. Elegibilidad
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Para participar, el usuario debe: (a) tener al menos <strong className="text-[#1A2B1E]">18 anos de edad</strong>;
              (b) residir en un pais donde este tipo de actividad de prediccion deportiva sea legal;
              (c) proporcionar informacion veraz y completa en el registro. La plataforma se reserva el
              derecho de solicitar verificacion de identidad en cualquier momento.
            </p>
          </CardContent>
        </Card>

        {/* 3. Registro y cuenta */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-[#3B82F6]" />
              3. Registro y Cuenta
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Cada persona natural puede tener una <strong className="text-[#1A2B1E]">unica cuenta activa</strong>. El usuario es responsable
              de mantener la confidencialidad de sus credenciales de acceso. Cualquier actividad realizada
              desde una cuenta es responsabilidad exclusiva de su titular. La creacion de cuentas a nombre
              de terceros esta prohibida.
            </p>
          </CardContent>
        </Card>

        {/* 4. Pagos y reembolsos */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-[#1B7A4E]" />
              4. Pagos y Reembolsos
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-3">
              El pago de la categoria elegida es obligatorio para participar en el pozo de premios y es
              <strong className="text-[#1A2B1E]"> definitivo</strong>. No se realizaran reembolsos una vez completado el registro, salvo que la
              plataforma cancele la competencia por causa de fuerza mayor (cancelacion oficial del torneo
              por parte de la FIFA u organismo rector). En ese caso, se reembolsara el 90% del monto pagado.
            </p>
          </CardContent>
        </Card>

        {/* 5. Modificacion de predicciones */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#3B82F6]" />
              5. Modificacion de Predicciones
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Las predicciones de marcadores pueden modificarse hasta <strong className="text-[#1A2B1E]">1 minuto antes del inicio oficial</strong> de cada partido. La eleccion de campeon y goleador del torneo es irrevocable desde el momento del registro. La plataforma no sera responsable por predicciones no enviadas o bloqueadas por problemas de conectividad del usuario.
            </p>
          </CardContent>
        </Card>

        {/* 6. Descalificacion */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />
              6. Descalificacion y Conducta
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-3">
              La plataforma se reserva el derecho de descalificar y banear a cualquier usuario que:
            </p>
            <ul className="space-y-2 text-[#5A7062]">
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">(a)</span>
                <span>Cree multiples cuentas;</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">(b)</span>
                <span>Intente manipular el sistema de puntuacion;</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">(c)</span>
                <span>Use bots, scripts o herramientas automatizadas;</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">(d)</span>
                <span>Comparta o venda cuentas;</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 font-bold">(e)</span>
                <span>Incurra en cualquier conducta que afecte la integridad del juego.</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* 7. Limitacion de responsabilidad */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-[#8BA396]" />
              7. Limitacion de Responsabilidad
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              La plataforma no se hace responsable por interrupciones del servicio causadas por fuerza mayor,
              fallos de terceros proveedores, o eventos fuera de su control razonable. La responsabilidad maxima
              de la plataforma hacia cualquier usuario se limita al monto pagado por dicho usuario.
            </p>
          </CardContent>
        </Card>

        {/* 8. Jurisdiccion */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Gavel className="w-5 h-5 text-[#0A4D2E]" />
              8. Jurisdiccion y Legislacion Aplicable
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Estos terminos se rigen por las leyes vigentes en la jurisdiccion donde opera la plataforma.
              Cualquier disputa sera sometida a los tribunales competentes de dicha jurisdiccion. Para
              consultas legales, contactar a <strong className="text-[#1A2B1E]">legal@orbe-global.com</strong>.
            </p>
          </CardContent>
        </Card>

        {/* 9. Cambios */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <RefreshCw className="w-5 h-5 text-[#3B82F6]" />
              9. Cambios a los Terminos
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              La plataforma podra actualizar estos terminos en cualquier momento. Los cambios seran notificados
              por correo electronico con al menos <strong className="text-[#1A2B1E]">7 dias de anticipacion</strong>. El uso continuo de la plataforma
              despues de esa notificacion implica la aceptacion de los nuevos terminos.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
