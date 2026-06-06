import { useState, useMemo } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save, Swords, AlertCircle } from "lucide-react";
import { Link } from "react-router";

export default function Predictions() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const { data: matchesWithPreds, isLoading } = trpc.predictions.myPredictionsWithMatches.useQuery(
    undefined,
    { enabled: isAuthenticated, retry: false }
  );
  const saveBulk = trpc.predictions.saveBulk.useMutation({
    onSuccess: () => {
      utils.predictions.myPredictionsWithMatches.invalidate();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    },
  });

  const [groupFilter, setGroupFilter] = useState("all");
  const [phaseFilter, setPhaseFilter] = useState("all");
  const [scores, setScores] = useState<Record<number, { a: string; b: string }>>({});
  const [saved, setSaved] = useState(false);

  const filtered = useMemo(() => {
    if (!matchesWithPreds) return [];
    return matchesWithPreds.filter((item) => {
      const match = item.match;
      if (groupFilter !== "all" && match.groupName !== groupFilter) return false;
      if (phaseFilter !== "all" && match.phase !== phaseFilter) return false;
      return true;
    });
  }, [matchesWithPreds, groupFilter, phaseFilter]);

  const predictedCount = matchesWithPreds?.filter((i) => i.prediction).length ?? 0;
  const totalCount = matchesWithPreds?.length ?? 104;

  const handleScoreChange = (matchId: number, side: "a" | "b", value: string) => {
    const num = parseInt(value);
    if (value === "" || (!isNaN(num) && num >= 0 && num <= 20)) {
      setScores((prev) => ({
        ...prev,
        [matchId]: { ...prev[matchId], [side]: value },
      }));
    }
  };

  const handleSave = () => {
    const toSave = Object.entries(scores)
      .filter(([_, v]) => v.a !== "" && v.b !== "")
      .map(([matchId, v]) => ({
        matchId: Number(matchId),
        predictedA: parseInt(v.a),
        predictedB: parseInt(v.b),
      }));
    if (toSave.length > 0) saveBulk.mutate(toSave);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F8FAF9]">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-[#8BA396] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[#1A2B1E] mb-2">Inicia Sesión</h2>
            <p className="text-[#5A7062] mb-4">Necesitas iniciar sesión para hacer tus predicciones</p>
            <Link to="/login">
              <Button className="bg-[#0A4D2E] hover:bg-[#063D22] text-white">{t.nav.login}</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center gap-2">
              <Swords className="w-8 h-8 text-[#0A4D2E]" />
              {t.predictions.title}
            </h1>
            <p className="text-[#5A7062] mt-1">
              {predictedCount} / {totalCount} {t.predictions.progress}
            </p>
          </div>
          <div className="w-full md:w-64 bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-[#0A4D2E] h-2.5 rounded-full transition-all"
              style={{ width: `${totalCount > 0 ? (predictedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Select value={groupFilter} onValueChange={setGroupFilter}>
            <SelectTrigger className="w-[140px] bg-white">
              <SelectValue placeholder={t.predictions.group} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.common.all}</SelectItem>
              {["A","B","C","D","E","F","G","H","I","J","K","L"].map((g) => (
                <SelectItem key={g} value={g}>Grupo {g}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={phaseFilter} onValueChange={setPhaseFilter}>
            <SelectTrigger className="w-[160px] bg-white">
              <SelectValue placeholder={t.predictions.phase} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.common.all}</SelectItem>
              <SelectItem value="group">Fase de Grupos</SelectItem>
              <SelectItem value="round_of_32">Round of 32</SelectItem>
              <SelectItem value="round_of_16">Round of 16</SelectItem>
              <SelectItem value="quarterfinal">Cuartos</SelectItem>
              <SelectItem value="semifinal">Semis</SelectItem>
              <SelectItem value="third_place">3er Lugar</SelectItem>
              <SelectItem value="final">Final</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Save Button */}
        {Object.keys(scores).length > 0 && (
          <div className="sticky top-20 z-30 mb-4">
            <Button
              onClick={handleSave}
              disabled={saveBulk.isPending}
              className="w-full bg-[#FF6B35] hover:bg-[#E55A2B] text-white font-bold py-3 shadow-lg"
            >
              <Save className="w-4 h-4 mr-2" />
              {saveBulk.isPending ? "Guardando..." : saved ? "Guardado!" : t.predictions.save}
              <Badge variant="secondary" className="ml-2 bg-white/20 text-white">
                {Object.keys(scores).length}
              </Badge>
            </Button>
          </div>
        )}

        {/* Matches List */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => {
              const match = item.match;
              const pred = item.prediction;
              const scoreA = scores[match.id]?.a ?? (pred ? String(pred.predictedA) : "");
              const scoreB = scores[match.id]?.b ?? (pred ? String(pred.predictedB) : "");
              const isFinished = match.status === "finished";
              const isLive = match.status === "live";

              return (
                <Card key={match.id} className={`border-0 shadow-sm ${isFinished ? "opacity-70" : ""}`}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      {/* Match Info */}
                      <div className="text-xs text-[#8BA396] shrink-0 w-full sm:w-32">
                        <div>{new Date(match.matchDate).toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" })}</div>
                        <div>{match.matchTime?.slice(0, 5)}</div>
                        {match.groupName && (
                          <Badge variant="outline" className="mt-1 text-[10px]">Grupo {match.groupName}</Badge>
                        )}
                      </div>

                      {/* Teams */}
                      <div className="flex-1 flex items-center justify-center gap-3 w-full">
                        <div className="flex items-center gap-2 flex-1 justify-end">
                          <span className="font-semibold text-[#1A2B1E] text-sm hidden sm:inline">{match.teamAName}</span>
                          <span className="text-2xl">{match.teamACode === "TBD" ? "🏳️" : match.teamAName.slice(0, 2)}</span>
                        </div>

                        {/* Score Inputs */}
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min={0}
                            max={20}
                            value={scoreA}
                            onChange={(e) => handleScoreChange(match.id, "a", e.target.value)}
                            disabled={isFinished}
                            className="w-14 h-10 text-center font-bold text-lg bg-[#F8FAF9] border-[#D1DDD6] rounded-lg"
                          />
                          <span className="text-[#8BA396] font-bold">vs</span>
                          <Input
                            type="number"
                            min={0}
                            max={20}
                            value={scoreB}
                            onChange={(e) => handleScoreChange(match.id, "b", e.target.value)}
                            disabled={isFinished}
                            className="w-14 h-10 text-center font-bold text-lg bg-[#F8FAF9] border-[#D1DDD6] rounded-lg"
                          />
                        </div>

                        <div className="flex items-center gap-2 flex-1">
                          <span className="text-2xl">{match.teamBCode === "TBD" ? "🏳️" : match.teamBName.slice(0, 2)}</span>
                          <span className="font-semibold text-[#1A2B1E] text-sm hidden sm:inline">{match.teamBName}</span>
                        </div>
                      </div>

                      {/* Status */}
                      <div className="shrink-0 w-full sm:w-24 text-center">
                        {isLive && (
                          <Badge className="bg-red-500 text-white animate-pulse">
                            {t.predictions.status.live}
                          </Badge>
                        )}
                        {isFinished && match.scoreA !== null && match.scoreB !== null && (
                          <div className="text-sm">
                            <span className="text-[#1A2B1E] font-bold">{match.scoreA}-{match.scoreB}</span>
                            {pred && (
                              <div className={`text-xs font-semibold ${pred.points > 0 ? "text-[#22C55E]" : "text-[#EF4444]"}`}>
                                {pred.points > 0 ? `+${pred.points} pts` : "0 pts"}
                              </div>
                            )}
                          </div>
                        )}
                        {!isLive && !isFinished && pred && (
                          <Badge variant="outline" className="text-[#22C55E] border-[#22C55E]">
                            Predicho
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
