import { useTranslation } from "@/hooks/useTranslation";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BookOpen, Target, Star, Clock, Scale, PiggyBank, Percent, AlertTriangle, Award } from "lucide-react";

export default function Rules() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-8">
          <BookOpen className="w-8 h-8 text-[#0A4D2E]" />
          {t.rules.title}
        </h1>

        {/* Points System */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-[#FF6B35]" />
              {t.rules.pointsSystem}
            </h2>
            <p className="text-[#5A7062] mb-4">{t.rules.matchPoints}</p>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAF9]">
                    <TableHead className="text-[#5A7062] font-semibold">Resultado</TableHead>
                    <TableHead className="text-[#5A7062] font-semibold">Ejemplo</TableHead>
                    <TableHead className="text-right text-[#5A7062] font-semibold">Puntos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {t.rules.pointTable.map((row: { result: string; example: string; points: string }, i: number) => (
                    <TableRow key={i} className="hover:bg-[#EDF2EF]">
                      <TableCell className="font-medium text-[#1A2B1E]">{row.result}</TableCell>
                      <TableCell className="text-[#5A7062] text-sm">{row.example}</TableCell>
                      <TableCell className="text-right">
                        <span className={`font-bold ${i === 0 ? "text-[#FFD700] text-lg" : "text-[#0A4D2E]"}`}>
                          {row.points}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Prize Pool Distribution */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <PiggyBank className="w-5 h-5 text-[#0A4D2E]" />
              Pozo Acumulado y Distribucion
            </h2>
            <div className="space-y-4 text-[#5A7062]">
              <div className="flex items-start gap-3 bg-[#F8FAF9] p-4 rounded-lg">
                <Percent className="w-5 h-5 text-[#FF6B35] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#1A2B1E]">90% al pozo, 10% a la plataforma</span>
                  <p className="text-sm mt-1">
                    De cada entrada pagada, el 90% se acumula en el pozo de premios y el 10% cubre costos operativos (servidores, mantenimiento, desarrollo). Esto es transparente y visible para todos los usuarios.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-[#F8FAF9] p-4 rounded-lg">
                <Award className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#1A2B1E]">1 ganador por categoria de plan</span>
                  <p className="text-sm mt-1">
                    El jugador con mas puntos dentro de cada categoria de plan (Bronze, Silver, Gold, Platinum) recibe el porcentaje del pozo correspondiente a su plan. Free no participa por premios.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-[#F8FAF9] p-4 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#1A2B1E]">Ejemplo practico</span>
                  <p className="text-sm mt-1">
                    Si el pozo tiene $10,000: el ganador Platinum se lleva $10,000 (100%), el ganador Gold $7,500 (75%), el ganador Silver $5,000 (50%), y el ganador Bronze $2,500 (25%). El mismo pozo, diferentes recompensas segun tu plan.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-[#F8FAF9] p-4 rounded-lg">
                <PiggyBank className="w-5 h-5 text-[#22C55E] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#1A2B1E]">Pozo publico y transparente</span>
                  <p className="text-sm mt-1">
                    El monto acumulado es visible para TODOS los usuarios (incluyendo Free) en tiempo real. La transparencia total genera confianza y motiva a mas participantes a unirse.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Extra Predictions */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-[#FFD700]" />
              {t.rules.extraPredictions}
            </h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#F8FAF9]">
                    <TableHead className="text-[#5A7062] font-semibold">Prediccion</TableHead>
                    <TableHead className="text-right text-[#5A7062] font-semibold">Puntos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {t.rules.extraTable.map((row: { result: string; points: string }, i: number) => (
                    <TableRow key={i} className="hover:bg-[#EDF2EF]">
                      <TableCell className="font-medium text-[#1A2B1E]">{row.result}</TableCell>
                      <TableCell className="text-right font-bold text-[#FFD700] text-lg">{row.points}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Deadlines */}
        <Card className="border-0 shadow-lg mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#3B82F6]" />
              {t.rules.deadlines}
            </h2>
            <p className="text-[#5A7062]">{t.rules.deadlineText}</p>
          </CardContent>
        </Card>

        {/* Tiebreakers */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-4">
              <Scale className="w-5 h-5 text-[#8BA396]" />
              {t.rules.tiebreakers}
            </h2>
            <p className="text-[#5A7062]">{t.rules.tiebreakerText}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
