import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  BookOpen, Target, Star, Clock, Scale, PiggyBank,
  AlertTriangle, Award, Shield, UserX, Lock, FileText, Zap,
  Timer, Trophy, Gavel, CreditCard, Ban
} from "lucide-react";

export default function Reglas() {
  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center justify-center gap-2 mb-3">
            <BookOpen className="w-8 h-8 text-[#0A4D2E]" />
            Reglamento Oficial
          </h1>
          <p className="text-[#5A7062]">
            Pozo Mundialista — Mundial FIFA 2026 · Versión 1.0 · Junio 2026
          </p>
          <p className="text-[#5A7062] text-sm mt-1">
            Documento confidencial — uso de todos los participantes
          </p>
        </div>

        {/* 1. Descripcion del juego */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-[#0A4D2E]" />
              1. Descripcion del Juego
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              El Pozo Mundialista es una quiniela de prediccion deportiva en la que los participantes
              pronostican los resultados de los partidos del Mundial de Futbol. Cada jugador acumula
              puntos segun la precision de sus predicciones. Al finalizar el torneo, el jugador con
              mayor puntaje dentro de cada categoria de plan se lleva el pozo acumulado correspondiente.
            </p>
          </CardContent>
        </Card>

        {/* 2. Categorias */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-[#FF6B35]" />
              2. Categorias de Participacion
            </h2>
            <p className="text-[#5A7062] mb-4">
              Existen cuatro categorias de participacion, cada una con un pozo de premios completamente independiente:
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAF9]">
                    <TableHead className="text-[#5A7062] font-semibold">BRONZE</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">SILVER</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">GOLD</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">PLATINUM</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold text-[#CD7F32] text-lg">$4.99 USD</TableCell>
                    <TableCell className="font-bold text-gray-500 text-lg">$9.99 USD</TableCell>
                    <TableCell className="font-bold text-[#FFD700] text-lg">$14.99 USD</TableCell>
                    <TableCell className="font-bold text-[#1A2B1E] text-lg">$19.99 USD</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="text-[#5A7062] text-sm">Pozo independiente</TableCell>
                    <TableCell className="text-[#5A7062] text-sm">Pozo independiente</TableCell>
                    <TableCell className="text-[#5A7062] text-sm">Pozo independiente</TableCell>
                    <TableCell className="text-[#5A7062] text-sm">Pozo independiente</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <p className="text-[#5A7062] mt-4 leading-relaxed">
              Un jugador solo puede inscribirse en una categoria por cuenta. Los participantes de Bronze
              compiten exclusivamente contra otros jugadores Bronze, y asi sucesivamente. No existe
              mezcla de pozos entre categorias.
            </p>
          </CardContent>
        </Card>

        {/* 3. Periodo de registro */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#3B82F6]" />
              3. Periodo de Registro
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-3">
              Las inscripciones estan abiertas desde el lanzamiento de la plataforma hasta 1 minuto antes
              del inicio del ultimo partido de la Fecha 2 del Mundial. No se aceptaran registros ni pagos
              despues de ese momento.
            </p>
            <div className="bg-[#F8FAF9] p-4 rounded-lg border-l-4 border-[#1B7A4E]">
              <p className="text-[#5A7062] text-sm italic">
                Los jugadores que se registren desde el inicio tendran acceso a mas partidos para acumular
                puntos. Sin embargo, quienes se registren mas tarde podran compensar con mayor precision
                en sus predicciones. El ganador sera quien acumule mas puntos totales al final del torneo,
                independientemente de cuando se haya registrado.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 4. Prediccion de campeon y goleador */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-[#FFD700]" />
              4. Prediccion de Campeon y Goleador
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-3">
              Al momento de completar el registro y el pago, cada jugador debera elegir obligatoriamente:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2 text-[#5A7062]">
                <Trophy className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                <span>La seleccion campeona del Mundial — otorga <strong className="text-[#1A2B1E]">+300 puntos</strong> si acierta.</span>
              </li>
              <li className="flex items-start gap-2 text-[#5A7062]">
                <Zap className="w-4 h-4 text-[#FF6B35] shrink-0 mt-0.5" />
                <span>El goleador del torneo (maximo anotador) — otorga <strong className="text-[#1A2B1E]">+300 puntos</strong> si acierta.</span>
              </li>
            </ul>
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <p className="text-red-700 text-sm font-medium">
                <AlertTriangle className="w-4 h-4 inline mr-1" />
                Estas elecciones son irrevocables una vez confirmado el registro y el pago. No se permiten
                modificaciones bajo ninguna circunstancia.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 5. Prediccion de partidos */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-[#FF6B35]" />
              5. Prediccion de Partidos
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-3">
              Para cada partido del Mundial, el jugador debe ingresar su marcador pronosticado (goles de cada equipo).
              Las predicciones pueden crearse y modificarse libremente hasta <strong className="text-[#1A2B1E]">1 minuto antes del pitazo inicial</strong> del partido correspondiente. El sistema mostrara una cuenta regresiva visible en tiempo real.
            </p>
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <p className="text-red-700 text-sm font-medium">
                <Ban className="w-4 h-4 inline mr-1" />
                Una vez iniciado el partido, el marcador queda bloqueado permanentemente y no admite cambios
                bajo ninguna circunstancia. La plataforma no sera responsable por predicciones no enviadas o
                no modificadas a tiempo por problemas de conectividad del usuario.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Sistema de puntos */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-[#FFD700]" />
              6. Sistema de Puntos
            </h2>
            <p className="text-[#5A7062] mb-4">
              Cada partido tiene un maximo de 200 puntos. Solo se aplica la categoria de mayor puntaje —
              los criterios no se acumulan entre si para el mismo partido.
            </p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAF9]">
                    <TableHead className="text-[#5A7062] font-semibold">Tipo de acierto</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">Ejemplo</TableHead>
                    <TableHead className="text-right text-[#5A7062] font-semibold">Puntos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { result: "Resultado exacto", example: "Predices 2-1 → resultado 2-1", points: "200 pts", highlight: true },
                    { result: "Aciertas el empate", example: "Predices 1-1 → resultado 2-2", points: "100 pts", highlight: false },
                    { result: "Ganador + goles de un equipo", example: "Predices 3-0 → resultado 3-1", points: "95 pts", highlight: false },
                    { result: "Aciertas el ganador", example: "Predices 3-1 → resultado 1-0", points: "75 pts", highlight: false },
                    { result: "Goles de un equipo", example: "Predices 1-2 → resultado 1-0", points: "20 pts", highlight: false },
                    { result: "Sin aciertos", example: "Predices 2-0 → resultado 1-3", points: "0 pts", highlight: false },
                  ].map((row, i) => (
                    <TableRow key={i} className="hover:bg-[#EDF2EF]">
                      <TableCell className="font-medium text-[#1A2B1E]">{row.result}</TableCell>
                      <TableCell className="text-[#5A7062] text-sm">{row.example}</TableCell>
                      <TableCell className="text-right">
                        <span className={`font-bold ${row.highlight ? "text-[#FFD700] text-lg" : "text-[#0A4D2E]"}`}>
                          {row.points}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="bg-[#F8FAF9] p-4 rounded-lg mt-4">
              <p className="text-[#5A7062] text-sm italic">
                Si aciertas el resultado exacto (200 pts), no se suman criterios inferiores.
                Se aplica unicamente el nivel mas alto alcanzado.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Bonificaciones */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-[#FFD700]" />
              7. Bonificaciones Globales
            </h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAF9]">
                    <TableHead className="text-[#5A7062] font-semibold">Bonificacion</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">Condicion</TableHead>
                    <TableHead className="text-right text-[#5A7062] font-semibold">Puntos extra</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="hover:bg-[#EDF2EF]">
                    <TableCell className="font-medium text-[#1A2B1E]">Campeon del torneo</TableCell>
                    <TableCell className="text-[#5A7062] text-sm">La seleccion elegida al registrarse gana el Mundial</TableCell>
                    <TableCell className="text-right font-bold text-[#FFD700] text-lg">+300 pts</TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-[#EDF2EF]">
                    <TableCell className="font-medium text-[#1A2B1E]">Goleador del torneo</TableCell>
                    <TableCell className="text-[#5A7062] text-sm">El jugador elegido termina como maximo goleador</TableCell>
                    <TableCell className="text-right font-bold text-[#FFD700] text-lg">+300 pts</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Bloqueo de predicciones */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Timer className="w-5 h-5 text-red-500" />
              8. Regla de Bloqueo de Predicciones
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Las predicciones de marcadores quedan bloqueadas automaticamente <strong className="text-[#1A2B1E]">1 minuto antes</strong> del inicio oficial de cada partido. El sistema mostrara una cuenta regresiva visible y enviara una notificacion de advertencia <strong className="text-[#1A2B1E]">15 minutos antes</strong> del cierre.
            </p>
            <p className="text-[#5A7062] mt-3 leading-relaxed">
              La eleccion de campeon y goleador del torneo es irrevocable desde el momento del registro.
              Ninguna modificacion tardia de marcadores sera aceptada por el sistema, sin excepcion alguna.
            </p>
          </CardContent>
        </Card>

        {/* Pozo acumulado */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <PiggyBank className="w-5 h-5 text-[#0A4D2E]" />
              9. Pozo Acumulado y Distribucion
            </h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAF9]">
                    <TableHead className="text-[#5A7062] font-semibold">Destino</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">Porcentaje</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">Descripcion</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-[#1A2B1E]">Pozo de premios</TableCell>
                    <TableCell className="font-bold text-[#1B7A4E]">90%</TableCell>
                    <TableCell className="text-[#5A7062]">Se acumula integramente para el ganador de la categoria</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-[#1A2B1E]">Costos operativos</TableCell>
                    <TableCell className="font-bold text-[#FF6B35]">10%</TableCell>
                    <TableCell className="text-[#5A7062]">Servidores, mantenimiento y desarrollo de la plataforma</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <p className="text-[#5A7062] mt-4 leading-relaxed">
              La distribucion es publica y visible en tiempo real para todos los usuarios. El pozo acumulado
              de cada categoria se actualiza automaticamente con cada nueva inscripcion.
            </p>
            <div className="bg-[#F8FAF9] p-4 rounded-lg mt-4">
              <p className="text-[#5A7062] text-sm">
                <strong>Ejemplo:</strong> Si hay 200 jugadores inscritos en Gold a $14.99, el pozo Gold sera
                de <strong className="text-[#1A2B1E]">$2,698.20</strong> (200 × $14.99 × 90%). El ganador de Gold recibe esa cantidad integra.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Un ganador por categoria */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-[#FFD700]" />
              10. Un Ganador por Categoria
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              El jugador con mas puntos al finalizar el Mundial dentro de cada plan (Bronze, Silver, Gold, Platinum)
              se lleva el <strong className="text-[#1A2B1E]">90% del pozo de su categoria</strong>. Los pozos no se mezclan entre categorias bajo ninguna circunstancia.
            </p>
          </CardContent>
        </Card>

        {/* Desempate */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Scale className="w-5 h-5 text-[#8BA396]" />
              11. Desempate
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              En caso de que dos o mas jugadores terminen empatados en el primer lugar de su categoria,
              <strong className="text-[#1A2B1E]"> el pozo se dividira en partes iguales</strong> entre ellos.
            </p>
          </CardContent>
        </Card>

        {/* Pago de premios */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-[#1B7A4E]" />
              12. Pago de Premios
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-3">
              Los premios se abonan dentro de los <strong className="text-[#1A2B1E]">5 dias habiles</strong> posteriores a la finalizacion del partido del campeonato. El ganador sera notificado por correo electronico y debera confirmar sus datos de pago dentro de los <strong className="text-[#1A2B1E]">15 dias corridos</strong>. Si no se confirman los datos en ese plazo, el pozo sera retenido por un periodo adicional de 30 dias antes de declararlo vencido.
            </p>
            <p className="text-[#5A7062] leading-relaxed">
              Para recibir el premio, el ganador debera presentar <strong className="text-[#1A2B1E]">documento de identidad valido</strong> que coincida con los datos de la cuenta registrada.
            </p>
          </CardContent>
        </Card>

        {/* Seguridad y cuentas unicas */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-[#0A4D2E]" />
              13. Cuenta Unica por Persona
            </h2>
            <p className="text-[#5A7062] leading-relaxed mb-4">
              Cada persona fisica puede registrar una unica cuenta en la plataforma. La creacion de multiples
              cuentas (multicuentas) con el fin de obtener ventaja en el juego esta <strong className="text-red-600">estrictamente prohibida</strong> y sera sancionada con descalificacion inmediata de todas las cuentas involucradas y perdida de los montos pagados, sin derecho a reembolso.
            </p>
          </CardContent>
        </Card>

        {/* Medidas de verificacion */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Lock className="w-5 h-5 text-[#1B7A4E]" />
              14. Medidas de Verificacion
            </h2>
            <ul className="space-y-3">
              {[
                "Verificacion de correo electronico obligatoria al registrarse (enlace de confirmacion).",
                "Validacion de numero de telefono movil unico por cuenta mediante SMS de verificacion.",
                "Deteccion automatica por direccion IP: multiples registros desde la misma IP activan revision manual.",
                "Revision de huellas digitales del dispositivo (browser fingerprinting) para identificar patrones de multicuenta.",
                "Verificacion de documento de identidad (cedula, pasaporte o DNI) requerida antes del cobro de premios.",
                "Un unico metodo de pago por persona: tarjetas o cuentas de pago registradas a nombre del titular de la cuenta.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#5A7062]">
                  <Gavel className="w-4 h-4 text-[#FF6B35] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Denuncia y revision */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />
              15. Proceso de Denuncia y Revision
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Cualquier usuario puede reportar sospechas de multicuenta o conducta irregular a traves del correo{" "}
              <strong className="text-[#1A2B1E]">seguridad@orbe-global.com</strong>. El equipo de revision evaluara cada caso
              en un plazo maximo de 72 horas. Las decisiones de descalificacion son definitivas e inapelables una vez concluida la investigacion.
            </p>
          </CardContent>
        </Card>

        {/* Sanciones */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <UserX className="w-5 h-5 text-red-500" />
              16. Sanciones por Infraccion
            </h2>
            <ul className="space-y-3">
              {[
                "Descalificacion permanente de todas las cuentas vinculadas al infractor.",
                "Perdida de todos los montos pagados, sin opcion a reembolso.",
                "Prohibicion permanente de volver a registrarse en la plataforma.",
                "En casos de fraude comprobado, se reserva el derecho de reportar a las autoridades competentes.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-red-700">
                  <Ban className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Seguridad de datos */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Lock className="w-5 h-5 text-[#1B7A4E]" />
              17. Seguridad de Datos y Pagos
            </h2>
            <ul className="space-y-3">
              {[
                "Todos los pagos procesados a traves de proveedores certificados PCI-DSS.",
                "La plataforma no almacena datos de tarjetas de credito en ningun caso.",
                "Las contrasenas se guardan cifradas mediante bcrypt con salt unico por usuario.",
                "Todas las comunicaciones estan protegidas con TLS 1.3.",
                "Revisiones de seguridad periodicas y registro de auditoria de accesos.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-[#5A7062]">
                  <Shield className="w-4 h-4 text-[#1B7A4E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Determinacion del ganador */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-[#FFD700]" />
              18. Determinacion del Ganador
            </h2>
            <p className="text-[#5A7062] leading-relaxed">
              Al concluir el torneo, el jugador con el mayor puntaje acumulado dentro de su categoria de plan
              es declarado ganador y recibe el <strong className="text-[#1A2B1E]">90% del pozo acumulado</strong> de su categoria.
              En caso de empate en el primer lugar, el pozo se divide en partes iguales entre los jugadores empatados.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
