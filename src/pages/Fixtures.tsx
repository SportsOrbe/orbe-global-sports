import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { allMatches, phaseLabels } from "@/data/matches";
import Flag from "@/components/Flag";
import { Calendar, MapPin, Clock, Filter } from "lucide-react";

export default function Fixtures() {
  const [phaseFilter, setPhaseFilter] = useState("all");

  const filtered = phaseFilter === "all"
    ? allMatches
    : allMatches.filter((m) => m.phase === phaseFilter);

  // Group by date
  const grouped: Record<string, typeof allMatches> = {};
  for (const match of filtered) {
    if (!grouped[match.matchDate]) grouped[match.matchDate] = [];
    grouped[match.matchDate].push(match);
  }
  const sortedDates = Object.keys(grouped).sort();

  const formatDate = (dateStr: string) => {
    return new Date(dateStr + "T12:00:00").toLocaleDateString("es-ES", {
      weekday: "long", year: "numeric", month: "long", day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center justify-center gap-2 mb-2">
            <Calendar className="w-8 h-8 text-[#0A4D2E]" />
            Calendario de Partidos
          </h1>
          <p className="text-[#5A7062]">104 partidos &middot; 11 Junio - 19 Julio 2026</p>
        </div>

        {/* Phase Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button onClick={() => setPhaseFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
              phaseFilter === "all" ? "bg-[#0A4D2E] text-white" : "bg-white text-[#5A7062] hover:bg-[#E5EBE7]"
            }`}>
            <Filter className="w-3 h-3" /> Todos
          </button>
          {Object.entries(phaseLabels).map(([key, label]) => (
            <button key={key} onClick={() => setPhaseFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                phaseFilter === key ? "bg-[#0A4D2E] text-white" : "bg-white text-[#5A7062] hover:bg-[#E5EBE7]"
              }`}>
              {label}
            </button>
          ))}
        </div>

        {/* Matches */}
        {sortedDates.length > 0 ? (
          sortedDates.map((date) => (
            <div key={date} className="mb-8">
              <h3 className="text-lg font-bold text-[#1A2B1E] mb-3 flex items-center gap-2 capitalize">
                <Clock className="w-4 h-4 text-[#8BA396]" />
                {formatDate(date)}
              </h3>
              <div className="space-y-2">
                {grouped[date].map((match) => (
                  <Card key={match.id} className="border-0 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        {/* Time */}
                        <div className="text-sm text-[#8BA396] w-full sm:w-20 shrink-0 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {match.matchTime}
                        </div>

                        {/* Group badge */}
                        {match.groupName && (
                          <div className="text-xs font-bold bg-[#0A4D2E] text-white px-2 py-0.5 rounded shrink-0">
                            Grupo {match.groupName}
                          </div>
                        )}

                        {/* Teams with flags */}
                        <div className="flex-1 flex items-center justify-center gap-3 min-w-0">
                          {/* Team A */}
                          <div className="flex items-center gap-2 flex-1 justify-end">
                            <span className="font-bold text-[#1A2B1E] text-sm sm:text-base truncate text-right">{match.teamAName}</span>
                            {match.teamAFlag && <Flag isoCode={match.teamAFlag} name={match.teamAName} size={32} />}
                          </div>

                          {/* Score */}
                          <div className="bg-[#F8FAF9] px-4 py-2 rounded-lg font-bold text-[#1A2B1E] text-lg shrink-0 min-w-[60px] text-center">
                            {match.scoreA !== null ? `${match.scoreA} - ${match.scoreB}` : "vs"}
                          </div>

                          {/* Team B */}
                          <div className="flex items-center gap-2 flex-1 justify-start">
                            {match.teamBFlag && <Flag isoCode={match.teamBFlag} name={match.teamBName} size={32} />}
                            <span className="font-bold text-[#1A2B1E] text-sm sm:text-base truncate">{match.teamBName}</span>
                          </div>
                        </div>

                        {/* Stadium */}
                        <div className="w-full sm:w-56 text-xs text-[#8BA396] flex items-center gap-1 shrink-0 justify-end">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span className="truncate">{match.stadium}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-[#8BA396]">
            <Calendar className="w-12 h-12 mx-auto mb-3" />
            <p>No hay partidos para mostrar</p>
          </div>
        )}
      </div>
    </div>
  );
}
