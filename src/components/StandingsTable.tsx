import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Flag from "./Flag";
import type { TeamStanding } from "@/data/standings";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StandingsTableProps {
  standings: TeamStanding[];
}

export default function StandingsTable({ standings }: StandingsTableProps) {
  const getRankStyle = (rank: number) => {
    if (rank === 0) return "bg-green-50 border-l-4 border-green-500";
    if (rank === 1) return "bg-green-50 border-l-4 border-green-400";
    if (rank === 2) return "bg-blue-50 border-l-4 border-blue-400";
    return "bg-gray-50 border-l-4 border-gray-300";
  };

  const getRankBadge = (rank: number) => {
    if (rank === 0) return <span className="w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center">1</span>;
    if (rank === 1) return <span className="w-6 h-6 rounded-full bg-green-400 text-white text-xs font-bold flex items-center justify-center">2</span>;
    if (rank === 2) return <span className="w-6 h-6 rounded-full bg-blue-400 text-white text-xs font-bold flex items-center justify-center">3</span>;
    return <span className="w-6 h-6 rounded-full bg-gray-400 text-white text-xs font-bold flex items-center justify-center">4</span>;
  };

  const getFormIcon = (result: "W" | "D" | "L") => {
    if (result === "W") return <TrendingUp className="w-3 h-3 text-green-600" />;
    if (result === "D") return <Minus className="w-3 h-3 text-gray-500" />;
    return <TrendingDown className="w-3 h-3 text-red-500" />;
  };

  const getFormBg = (result: "W" | "D" | "L") => {
    if (result === "W") return "bg-green-100";
    if (result === "D") return "bg-gray-100";
    return "bg-red-100";
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#0A1F14] hover:bg-[#0A1F14]">
            <TableHead className="text-white font-semibold text-center w-10">#</TableHead>
            <TableHead className="text-white font-semibold">Equipo</TableHead>
            <TableHead className="text-white font-semibold text-center">PJ</TableHead>
            <TableHead className="text-white font-semibold text-center">PG</TableHead>
            <TableHead className="text-white font-semibold text-center">PE</TableHead>
            <TableHead className="text-white font-semibold text-center">PP</TableHead>
            <TableHead className="text-white font-semibold text-center">GF</TableHead>
            <TableHead className="text-white font-semibold text-center">GC</TableHead>
            <TableHead className="text-white font-semibold text-center">DG</TableHead>
            <TableHead className="text-white font-semibold text-center">Pts</TableHead>
            <TableHead className="text-white font-semibold text-center">Forma</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {standings.map((team, idx) => (
            <TableRow
              key={team.teamCode}
              className={`${getRankStyle(idx)} hover:opacity-80 transition-opacity`}
            >
              <TableCell className="text-center">{getRankBadge(idx)}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Flag isoCode={team.teamFlag} name={team.teamName} size={28} />
                  <span className="font-semibold text-[#1A2B1E] text-sm">{team.teamName}</span>
                </div>
              </TableCell>
              <TableCell className="text-center font-medium text-[#5A7062]">{team.played}</TableCell>
              <TableCell className="text-center text-green-600 font-medium">{team.won}</TableCell>
              <TableCell className="text-center text-gray-500 font-medium">{team.drawn}</TableCell>
              <TableCell className="text-center text-red-500 font-medium">{team.lost}</TableCell>
              <TableCell className="text-center font-medium text-[#5A7062]">{team.goalsFor}</TableCell>
              <TableCell className="text-center font-medium text-[#5A7062]">{team.goalsAgainst}</TableCell>
              <TableCell className={`text-center font-bold ${team.goalDifference > 0 ? "text-green-600" : team.goalDifference < 0 ? "text-red-500" : "text-gray-500"}`}>
                {team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}
              </TableCell>
              <TableCell className="text-center">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFD700] text-[#1A2B1E] font-bold text-sm">
                  {team.points}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <div className="flex gap-1 justify-center">
                  {team.form.length === 0 ? (
                    <span className="text-gray-300 text-xs">-</span>
                  ) : (
                    team.form.map((f, i) => (
                      <span
                        key={i}
                        className={`w-5 h-5 rounded flex items-center justify-center ${getFormBg(f)}`}
                        title={f === "W" ? "Victoria" : f === "D" ? "Empate" : "Derrota"}
                      >
                        {getFormIcon(f)}
                      </span>
                    ))
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
