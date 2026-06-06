import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { trpc } from "@/providers/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, BarChart3, Users, Crown, Info } from "lucide-react";

const planColors: Record<string, string> = {
  free: "bg-[#E8F5E9] text-[#2E7D32]",
  bronze: "bg-[#FFF3E0] text-[#E65100]",
  silver: "bg-[#F5F5F5] text-[#616161]",
  gold: "bg-[#FFF8E1] text-[#F57F17]",
  platinum: "bg-[#E3F2FD] text-[#1565C0]",
};

const rankIcons = [Trophy, Medal, Award];
const rankColors = ["text-[#FFD700]", "text-[#C0C0C0]", "text-[#CD7F32]"];

type PlanType = "bronze" | "silver" | "gold" | "platinum";

export default function Leaderboard() {
  const { t } = useTranslation();
  const [activePlan, setActivePlan] = useState<PlanType>("gold");
  const [offset, setOffset] = useState(0);

  const { data: entries, isLoading } = trpc.leaderboard.byPlan.useQuery({
    plan: activePlan,
    limit: 50,
    offset,
  });

  const { data: paymentStats } = trpc.payments.stats.useQuery(undefined, { retry: false });
  // Separate prize pools per category
  const prizePools = paymentStats?.prizePools ?? {};
  const totalPrizePool = Object.values(prizePools).reduce((a, b) => a + b, 0);
  // Winner takes 100% of their category's pool
  const planPrize = prizePools[activePlan] ?? 0;

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-2">
          <BarChart3 className="w-8 h-8 text-[#0A4D2E]" />
          {t.leaderboard.title}
        </h1>

        {/* Explanation Banner */}
        <div className="bg-gradient-to-r from-[#FFF8E1] to-white border border-[#FFD700]/30 rounded-xl p-4 mb-6 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
          <div className="text-sm text-[#5A7062]">
            <strong className="text-[#1A2B1E]">Como funciona:</strong> Cada plan es una categoria independiente.
            Los jugadores de Bronze compiten solo contra Bronze, Silver vs Silver, etc.
            El ganador de cada categoria se lleva el porcentaje del pozo que corresponde a su plan.
          </div>
        </div>

        {/* Plan Category Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
          {([
            { plan: "bronze" as PlanType, name: "Bronze", prize: "100%", color: "#E65100", bg: "from-[#FFF3E0] to-white" },
            { plan: "silver" as PlanType, name: "Silver", prize: "100%", color: "#616161", bg: "from-[#F5F5F5] to-white" },
            { plan: "gold" as PlanType, name: "Gold", prize: "100%", color: "#F57F17", bg: "from-[#FFF8E1] to-white" },
            { plan: "platinum" as PlanType, name: "Platinum", prize: "100%", color: "#1565C0", bg: "from-[#E3F2FD] to-white" },
          ]).map((p) => (
            <button
              key={p.plan}
              onClick={() => { setActivePlan(p.plan); setOffset(0); }}
              className={`relative rounded-xl p-4 text-left transition-all border-2 ${
                activePlan === p.plan
                  ? "border-[#0A4D2E] shadow-lg scale-[1.02]"
                  : "border-transparent hover:border-[#D1DDD6] bg-white"
              }`}
              style={activePlan === p.plan ? { background: `linear-gradient(135deg, ${p.color}10, white)` } : {}}
            >
              {activePlan === p.plan && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#0A4D2E] rounded-full flex items-center justify-center">
                  <Crown className="w-3 h-3 text-white" />
                </div>
              )}
              <div className="font-bold text-[#1A2B1E] text-lg">{p.name}</div>
              <div className="text-2xl font-bold" style={{ color: p.color }}>{p.prize}</div>
              <div className="text-xs text-[#8BA396]">del pozo acumulado</div>
            </button>
          ))}
        </div>

        {/* Prize Pool for this category */}
        <Card className="border-0 shadow-sm mb-6 bg-gradient-to-r from-[#0A4D2E] to-[#1B7A4E]">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-[#FFD700]" />
              <div>
                <div className="text-white/70 text-sm">Premio para el ganador {activePlan.charAt(0).toUpperCase() + activePlan.slice(1)}</div>
                <div className="text-[#FFD700] text-2xl font-bold">${planPrize.toLocaleString()} USD</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white/50 text-xs">Pozo total</div>
              <div className="text-white font-semibold">${totalPrizePool.toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>

        {/* Top 3 for this plan */}
        {entries && entries.length > 0 && entries.slice(0, 3).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {entries.slice(0, 3).map((player, i) => {
              const Icon = rankIcons[i] || Award;
              const color = rankColors[i];
              const bgColors = [
                "bg-gradient-to-b from-[#FFD700]/20 to-[#B8860B]/10 border-[#FFD700]/30",
                "bg-gradient-to-b from-[#C0C0C0]/20 to-[#808080]/10 border-[#C0C0C0]/30",
                "bg-gradient-to-b from-[#CD7F32]/20 to-[#8B4513]/10 border-[#CD7F32]/30",
              ];
              return (
                <Card key={player.userId} className={`border ${bgColors[i]} shadow-lg`}>
                  <CardContent className="p-5 text-center">
                    <Icon className={`w-10 h-10 ${color} mx-auto mb-2`} />
                    <div className="text-3xl font-bold text-[#1A2B1E] mb-1">#{player.rank}</div>
                    <div className="flex items-center justify-center gap-2 mb-1">
                      {player.avatar ? (
                        <img src={player.avatar} alt="" className="w-8 h-8 rounded-full" />
                      ) : (
                        <Users className="w-8 h-8 text-[#8BA396]" />
                      )}
                      <span className="font-bold text-[#1A2B1E]">{player.name || "Anonymous"}</span>
                    </div>
                    <Badge className={`${planColors[player.plan]} capitalize mb-2`}>{player.plan}</Badge>
                    <div className="text-3xl font-bold text-[#0A4D2E]">{player.totalPoints}</div>
                    <div className="text-sm text-[#5A7062]">puntos</div>
                    {i === 0 && (
                      <div className="mt-2 bg-[#FFD700] text-[#0A1F14] text-xs font-bold px-3 py-1 rounded-full inline-block">
                        Ganador: ${planPrize.toLocaleString()}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Table */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#F8FAF9]">
                  <TableHead className="w-16 text-[#5A7062] font-semibold">{t.leaderboard.rank}</TableHead>
                  <TableHead className="text-[#5A7062] font-semibold">{t.leaderboard.player}</TableHead>
                  <TableHead className="text-[#5A7062] font-semibold">Plan</TableHead>
                  <TableHead className="text-right text-[#5A7062] font-semibold">{t.leaderboard.points}</TableHead>
                  <TableHead className="text-right text-[#5A7062] font-semibold">{t.leaderboard.accuracy}</TableHead>
                  <TableHead className="text-right text-[#5A7062] font-semibold">Predicciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <TableRow key={i}>
                      {Array.from({ length: 6 }).map((_, j) => (
                        <TableCell key={j}><Skeleton className="h-4" /></TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : entries?.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-10 text-[#8BA396]">
                      <Users className="w-12 h-12 mx-auto mb-3" />
                      <p>No hay jugadores en esta categoria todavia</p>
                      <p className="text-sm mt-1">Sé el primero en unirte al plan {activePlan}!</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  entries?.map((entry) => (
                    <TableRow key={entry.userId} className="hover:bg-[#EDF2EF] transition-colors">
                      <TableCell className="font-bold text-[#1A2B1E]">
                        {entry.rank <= 3 ? (
                          <span className={rankColors[entry.rank - 1]}>#{entry.rank}</span>
                        ) : (
                          `#${entry.rank}`
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {entry.avatar ? (
                            <img src={entry.avatar} alt="" className="w-6 h-6 rounded-full" />
                          ) : (
                            <Users className="w-5 h-5 text-[#8BA396]" />
                          )}
                          <span className="font-medium text-[#1A2B1E]">{entry.name || "Anonymous"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${planColors[entry.plan]} capitalize`}>{entry.plan}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-bold text-[#0A4D2E]">{entry.totalPoints}</TableCell>
                      <TableCell className="text-right text-[#5A7062]">{entry.accuracy}%</TableCell>
                      <TableCell className="text-right text-[#5A7062]">{entry.totalPredictions}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-6">
          <button
            onClick={() => setOffset(Math.max(0, offset - 50))}
            disabled={offset === 0}
            className="px-4 py-2 rounded-lg bg-white shadow-sm text-[#1A2B1E] disabled:opacity-50 hover:bg-[#F8FAF9]"
          >
            Anterior
          </button>
          <button
            onClick={() => setOffset(offset + 50)}
            disabled={!entries || entries.length < 50}
            className="px-4 py-2 rounded-lg bg-white shadow-sm text-[#1A2B1E] disabled:opacity-50 hover:bg-[#F8FAF9]"
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}
