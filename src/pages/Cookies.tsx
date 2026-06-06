import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Cookie, HelpCircle, Eye, Settings, Mail } from "lucide-react";

export default function Cookies() {
  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center justify-center gap-2 mb-3">
            <Cookie className="w-8 h-8 text-[#0A4D2E]" />
            Politica de Cookies
          </h1>
          <p className="text-[#5A7062]">Ultima actualizacion: junio 2026</p>
        </div>

        {/* What are cookies */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-[#3B82F6]" />
              Que son las Cookies?
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Las cookies son pequenos archivos de texto que se almacenan en el dispositivo del usuario al visitar
              nuestra plataforma. Nos permiten recordar preferencias, mantener sesiones activas y analizar el uso
              del sitio para mejorarlo.
            </p>
          </CardContent>
        </Card>

        {/* Types of cookies */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Cookie className="w-5 h-5 text-[#FF6B35]" />
              Tipos de Cookies que Utilizamos
            </h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAF9]">
                    <TableHead className="text-[#5A7062] font-semibold">Tipo</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">Finalidad</TableHead>
                    <TableHead className="text-right text-[#5A7062] font-semibold">Duracion</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-[#1A2B1E]">Esenciales</TableCell>
                    <TableCell className="text-[#5A7062]">Autenticacion, sesion activa, seguridad CSRF</TableCell>
                    <TableCell className="text-right font-medium">Sesion</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-[#1A2B1E]">Funcionales</TableCell>
                    <TableCell className="text-[#5A7062]">Recordar idioma y preferencias del usuario</TableCell>
                    <TableCell className="text-right font-medium">1 ano</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-[#1A2B1E]">Analiticas</TableCell>
                    <TableCell className="text-[#5A7062]">Estadisticas de uso para mejorar la plataforma</TableCell>
                    <TableCell className="text-right font-medium">13 meses</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-[#1A2B1E]">Seguridad</TableCell>
                    <TableCell className="text-[#5A7062]">Deteccion de fraude, fingerprinting de dispositivo</TableCell>
                    <TableCell className="text-right font-medium">30 dias</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <div className="bg-[#F8FAF9] p-4 rounded-lg mt-4">
              <p className="text-[#5A7062] text-sm">
                <strong>Nota importante:</strong> No utilizamos cookies publicitarias ni de seguimiento entre sitios.
                No compartimos datos de cookies con redes publicitarias de ningun tipo.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Management */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Settings className="w-5 h-5 text-[#8BA396]" />
              Gestion de Cookies
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-3">
              Al ingresar por primera vez a la plataforma, se mostrara un banner de consentimiento para cookies
              no esenciales. Las <strong className="text-[#1A2B1E]">cookies esenciales no pueden desactivarse</strong>, ya que son necesarias para el
              funcionamiento del servicio.
            </p>
            <p className="text-[#5A7062] leading-relaxed">
              El usuario puede modificar sus preferencias en cualquier momento desde la seccion{" "}
              <strong className="text-[#1A2B1E]">Configuracion de privacidad</strong> en su perfil.
            </p>
          </CardContent>
        </Card>

        {/* Third party */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-[#3B82F6]" />
              Cookies de Terceros
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Nuestro proveedor de pagos puede establecer cookies propias estrictamente necesarias para procesar
              transacciones de forma segura. Estas cookies estan sujetas a la politica de privacidad del proveedor
              correspondiente y no son controladas por nuestra plataforma.
            </p>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Mail className="w-5 h-5 text-[#1B7A4E]" />
              Contacto
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Para consultas sobre esta politica, escribir a{" "}
              <strong className="text-[#1A2B1E]">privacidad@orbe-global.com</strong>.
            </p>
            <p className="text-[#5A7062] text-sm mt-3 italic">
              Esta politica de cookies podra actualizarse para reflejar cambios en la tecnologia o legislacion
              aplicable. Se notificara a los usuarios con antelacion razonable.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
