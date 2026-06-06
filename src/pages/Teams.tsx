import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { worldCupTeams } from "@/data/teams";
import Flag from "@/components/Flag";
import { FlagIcon, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const confederations = ["UEFA", "CONMEBOL", "CAF", "AFC", "CONCACAF", "OFC"];

export default function Teams() {
  const [search, setSearch] = useState("");
  const [confFilter, setConfFilter] = useState("all");

  const filtered = worldCupTeams.filter((team) => {
    if (search && !team.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (confFilter !== "all" && team.confederation !== confFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center justify-center gap-2 mb-2">
            <FlagIcon className="w-8 h-8 text-[#0A4D2E]" />
            48 Selecciones del Mundial 2026
          </h1>
          <p className="text-[#5A7062]">Todas las naciones que competiran por la gloria</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8BA396]" />
            <Input
              placeholder="Buscar seleccion..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setConfFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                confFilter === "all" ? "bg-[#0A4D2E] text-white" : "bg-white text-[#5A7062] hover:bg-[#E5EBE7]"
              }`}
            >
              Todas
            </button>
            {confederations.map((c) => (
              <button
                key={c}
                onClick={() => setConfFilter(c)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  confFilter === c ? "bg-[#0A4D2E] text-white" : "bg-white text-[#5A7062] hover:bg-[#E5EBE7]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {filtered.map((team, i) => (
            <Card key={`${team.code}-${i}`} className="border-0 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer bg-white">
              <CardContent className="p-4 text-center">
                <div className="flex justify-center mb-2">
                  <Flag isoCode={team.isoCode} name={team.name} size={64} />
                </div>
                <div className="font-semibold text-[#1A2B1E] text-sm truncate">{team.name}</div>
                <div className="text-xs text-[#8BA396] mt-1">Grupo {team.groupName} &middot; {team.confederation}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#8BA396]">
            <FlagIcon className="w-12 h-12 mx-auto mb-3" />
            <p>No se encontraron selecciones</p>
          </div>
        )}
      </div>
    </div>
  );
}
