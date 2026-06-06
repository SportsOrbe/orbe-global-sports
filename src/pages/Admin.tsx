import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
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
import {
  Shield, Users, DollarSign, BarChart3,
  CreditCard, Search, Crown, TrendingUp, PiggyBank,
} from "lucide-react";
import { Navigate } from "react-router";
import { Input } from "@/components/ui/input";

const planColors: Record<string, string> = {
  free: "bg-[#E8F5E9] text-[#2E7D32]",
  bronze: "bg-[#FFF3E0] text-[#E65100]",
  silver: "bg-[#F5F5F5] text-[#616161]",
  gold: "bg-[#FFF8E1] text-[#F57F17]",
  platinum: "bg-[#E3F2FD] text-[#1565C0]",
};

export default function Admin() {
  const { user, isLoading } = useAuth();
  const [userSearch, setUserSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "payments">("overview");

  const { data: stats } = trpc.payments.stats.useQuery(undefined, { enabled: user?.role === "admin", retry: false });
  const { data: allPayments } = trpc.payments.allPayments.useQuery(undefined, { enabled: user?.role === "admin" && activeTab === "payments", retry: false });
  const { data: leaderboard } = trpc.leaderboard.global.useQuery({ limit: 100, offset: 0 }, { enabled: user?.role === "admin" });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8FAF9] py-8">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <Skeleton className="h-10 w-48" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const totalPrizePool = Math.round((stats?.totalRevenue ?? 0) * 0.9);
  const platformCut = Math.round((stats?.totalRevenue ?? 0) * 0.1);

  const filteredUsers = leaderboard?.filter((entry) => {
    if (!userSearch) return true;
    const searchLower = userSearch.toLowerCase();
    return (
      entry.name?.toLowerCase().includes(searchLower) ||
      entry.userId.toString().includes(searchLower) ||
      entry.plan.toLowerCase().includes(searchLower)
    );
  });

  const planCounts = leaderboard?.reduce((acc, entry) => {
    acc[entry.plan] = (acc[entry.plan] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) ?? {};

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center gap-2 mb-8">
          <Shield className="w-8 h-8 text-[#0A4D2E]" />
          Panel de Administracion
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#0A4D2E]/10 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-[#0A4D2E]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1A2B1E]">${stats?.totalRevenue ?? 0}</div>
                  <div className="text-sm text-[#5A7062]">Ingresos Totales</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FFD700]/10 rounded-xl flex items-center justify-center">
                  <PiggyBank className="w-6 h-6 text-[#FFD700]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#FFD700]">${totalPrizePool}</div>
                  <div className="text-sm text-[#5A7062]">Pozo Acumulado (90%)</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FF6B35]/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#FF6B35]">${platformCut}</div>
                  <div className="text-sm text-[#5A7062]">Tu Ganancia (10%)</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1A2B1E]">{stats?.totalPayments ?? 0}</div>
                  <div className="text-sm text-[#5A7062]">Pagos Completados</div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#8B5CF6]/10 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-[#8B5CF6]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1A2B1E]">{leaderboard?.length ?? 0}</div>
                  <div className="text-sm text-[#5A7062]">Jugadores Registrados</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plan Distribution */}
        <Card className="border-0 shadow-sm mb-8">
          <CardContent className="p-5">
            <h2 className="text-lg font-bold text-[#1A2B1E] mb-4 flex items-center gap-2">
              <Crown className="w-5 h-5 text-[#FFD700]" />
              Distribucion por Plan
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {["free", "bronze", "silver", "gold", "platinum"].map((plan) => {
                const count = planCounts[plan] ?? 0;
                const revenue = stats?.byPlan?.find((b) => b.plan === plan);
                return (
                  <div key={plan} className="bg-[#F8FAF9] rounded-xl p-4 text-center">
                    <Badge className={`${planColors[plan]} capitalize mb-2`}>{plan}</Badge>
                    <div className="text-2xl font-bold text-[#1A2B1E]">{count}</div>
                    <div className="text-xs text-[#5A7062]">jugadores</div>
                    {revenue && (
                      <div className="text-sm text-[#0A4D2E] font-semibold mt-1">${revenue.revenue}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { id: "overview" as const, label: "Pagos", icon: CreditCard },
            { id: "users" as const, label: "Jugadores", icon: Users },
            { id: "payments" as const, label: "Historial Completo", icon: BarChart3 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                activeTab === tab.id ? "bg-[#0A4D2E] text-white" : "bg-white text-[#5A7062] hover:bg-[#E5EBE7]"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-[#1A2B1E] mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#0A4D2E]" />
                Resumen de Pagos por Plan
              </h2>
              {!stats?.byPlan || stats.byPlan.length === 0 ? (
                <p className="text-[#8BA396] text-center py-8">No hay pagos registrados aun</p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#F8FAF9]">
                        <TableHead className="text-[#5A7062]">Plan</TableHead>
                        <TableHead className="text-[#5A7062]">Jugadores</TableHead>
                        <TableHead className="text-[#5A7062]">Ingresos</TableHead>
                        <TableHead className="text-[#5A7062]">Al Pozo (90%)</TableHead>
                        <TableHead className="text-[#5A7062]">Plataforma (10%)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stats.byPlan.map((item) => (
                        <TableRow key={item.plan} className="hover:bg-[#EDF2EF]">
                          <TableCell>
                            <Badge className={`${planColors[item.plan]} capitalize`}>{item.plan}</Badge>
                          </TableCell>
                          <TableCell className="font-semibold">{item.count}</TableCell>
                          <TableCell className="font-semibold text-[#1A2B1E]">${item.revenue}</TableCell>
                          <TableCell className="text-[#FFD700] font-semibold">${Math.round(item.revenue * 0.9)}</TableCell>
                          <TableCell className="text-[#FF6B35] font-semibold">${Math.round(item.revenue * 0.1)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-[#1A2B1E] flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#0A4D2E]" />
                  Jugadores Registrados ({filteredUsers?.length ?? 0})
                </h2>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8BA396]" />
                  <Input
                    placeholder="Buscar por nombre, ID o plan..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              {!filteredUsers || filteredUsers.length === 0 ? (
                <p className="text-[#8BA396] text-center py-8">
                  {userSearch ? "No se encontraron jugadores" : "No hay jugadores registrados"}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#F8FAF9]">
                        <TableHead className="text-[#5A7062]">ID</TableHead>
                        <TableHead className="text-[#5A7062]">Nombre</TableHead>
                        <TableHead className="text-[#5A7062]">Plan</TableHead>
                        <TableHead className="text-right text-[#5A7062]">Puntos</TableHead>
                        <TableHead className="text-right text-[#5A7062]">Predicciones</TableHead>
                        <TableHead className="text-right text-[#5A7062]">Precision</TableHead>
                        <TableHead className="text-[#5A7062]">Pais</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((entry) => (
                        <TableRow key={entry.userId} className="hover:bg-[#EDF2EF]">
                          <TableCell className="text-sm text-[#8BA396]">#{entry.userId}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {entry.avatar ? (
                                <img src={entry.avatar} alt="" className="w-6 h-6 rounded-full" />
                              ) : (
                                <div className="w-6 h-6 bg-[#E5EBE7] rounded-full flex items-center justify-center text-xs text-[#8BA396]">
                                  {(entry.name || "?")[0]}
                                </div>
                              )}
                              <span className="font-medium text-[#1A2B1E]">{entry.name || "Anonymous"}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={`${planColors[entry.plan]} capitalize`}>{entry.plan}</Badge>
                          </TableCell>
                          <TableCell className="text-right font-bold text-[#0A4D2E]">{entry.totalPoints}</TableCell>
                          <TableCell className="text-right text-[#5A7062]">{entry.totalPredictions}</TableCell>
                          <TableCell className="text-right text-[#5A7062]">{entry.accuracy}%</TableCell>
                          <TableCell className="text-sm text-[#8BA396]">{entry.country || "N/A"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Payments Tab */}
        {activeTab === "payments" && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold text-[#1A2B1E] mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#0A4D2E]" />
                Historial Completo de Pagos
              </h2>
              {!allPayments || allPayments.length === 0 ? (
                <p className="text-[#8BA396] text-center py-8">No hay pagos registrados aun</p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#F8FAF9]">
                        <TableHead className="text-[#5A7062]">ID</TableHead>
                        <TableHead className="text-[#5A7062]">Usuario</TableHead>
                        <TableHead className="text-[#5A7062]">Plan</TableHead>
                        <TableHead className="text-[#5A7062]">Monto</TableHead>
                        <TableHead className="text-[#5A7062]">Al Pozo</TableHead>
                        <TableHead className="text-[#5A7062]">A Ti</TableHead>
                        <TableHead className="text-[#5A7062]">Estado</TableHead>
                        <TableHead className="text-[#5A7062]">Metodo</TableHead>
                        <TableHead className="text-[#5A7062]">Fecha</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allPayments.map((payment) => (
                        <TableRow key={payment.id} className="hover:bg-[#EDF2EF]">
                          <TableCell className="text-sm">#{payment.id}</TableCell>
                          <TableCell className="text-sm">#{payment.userId}</TableCell>
                          <TableCell>
                            <Badge className={`${planColors[payment.plan]} capitalize`}>{payment.plan}</Badge>
                          </TableCell>
                          <TableCell className="font-semibold">${payment.amount}</TableCell>
                          <TableCell className="text-[#FFD700]">${Math.round(payment.amount * 0.9)}</TableCell>
                          <TableCell className="text-[#FF6B35]">${Math.round(payment.amount * 0.1)}</TableCell>
                          <TableCell>
                            <Badge className={payment.status === "completed" ? "bg-[#22C55E]" : "bg-[#F59E0B]"}>
                              {payment.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">{payment.method || "N/A"}</TableCell>
                          <TableCell className="text-sm text-[#8BA396]">
                            {payment.createdAt ? new Date(payment.createdAt).toLocaleDateString("es-ES") : "N/A"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
