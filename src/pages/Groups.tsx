import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getTeamsByGroup } from "@/data/teams";
import { allMatches as matches } from "@/data/matches";
import { getGroupStats } from "@/data/standings";
import Flag from "@/components/Flag";
import StandingsTable from "@/components/StandingsTable";
import { Shield, Table2 } from "lucide-react";

export default function Groups() {
  const groupNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
  const [activeGroup, setActiveGroup] = useState("A");

  const teamsByGroup = getTeamsByGroup();

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center gap-2">
            <Shield className="w-8 h-8 text-[#0A4D2E]" />
            Grupos del Mundial 2026
          </h1>
          <p className="text-[#5A7062] mt-2">
            12 grupos, 48 selecciones. Los 2 primeros de cada grupo avanzan a la fase de eliminación directa.
          </p>
        </div>

        <Tabs value={activeGroup} onValueChange={setActiveGroup} className="space-y-6">
          <TabsList className="flex flex-wrap h-auto bg-white border border-[#D1E7DD] p-1 gap-1">
            {groupNames.map((g) => (
              <TabsTrigger
                key={g}
                value={g}
                className="px-4 py-2 text-sm font-semibold data-[state=active]:bg-[#0A4D2E] data-[state=active]:text-white rounded-md"
              >
                Grupo {g}
              </TabsTrigger>
            ))}
          </TabsList>

          {groupNames.map((g) => {
            const groupTeams = teamsByGroup[g] || [];
            const standings = getGroupStats(g, matches);

            return (
              <TabsContent key={g} value={g} className="space-y-6">
                {/* Standings Table */}
                <Card className="border-0 shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-[#0A1F14] to-[#1B7A4E] text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Table2 className="w-5 h-5" />
                      Tabla de Posiciones — Grupo {g}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <StandingsTable standings={standings} />
                  </CardContent>
                </Card>

                {/* Teams in Group */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {groupTeams.map((team) => {
                    const teamStanding = standings.find((s) => s.teamCode === team.code);
                    return (
                      <Card key={team.code} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <Flag isoCode={team.isoCode} name={team.name} size={56} />
                            <div className="flex-1">
                              <h3 className="font-bold text-[#1A2B1E] text-lg">{team.name}</h3>
                              <p className="text-sm text-[#5A7062]">{team.confederation}</p>
                              {teamStanding && teamStanding.played > 0 && (
                                <div className="flex gap-3 mt-2 text-xs">
                                  <span className="bg-[#F8FAF9] px-2 py-1 rounded font-medium">
                                    PJ: {teamStanding.played}
                                  </span>
                                  <span className="bg-[#F8FAF9] px-2 py-1 rounded font-medium text-green-600">
                                    Pts: {teamStanding.points}
                                  </span>
                                  <span className="bg-[#F8FAF9] px-2 py-1 rounded font-medium">
                                    DG: {teamStanding.goalDifference > 0 ? `+${teamStanding.goalDifference}` : teamStanding.goalDifference}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </div>
  );
}
