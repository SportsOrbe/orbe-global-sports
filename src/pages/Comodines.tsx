import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sparkles, Trophy, Zap, ShoppingCart, CheckCircle,
  AlertTriangle, ArrowRight, Crown, Target
} from "lucide-react";

export default function Comodines() {
  const { isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const { data: pricing } = trpc.wildcards.pricing.useQuery();
  const { data: myWildcards } = trpc.wildcards.myWildcards.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const purchaseMutation = trpc.wildcards.purchase.useMutation({
    onSuccess: () => utils.wildcards.myWildcards.invalidate(),
  });
  const useMutation_ = trpc.wildcards.use.useMutation({
    onSuccess: () => utils.wildcards.myWildcards.invalidate(),
  });

  const [championValue, setChampionValue] = useState("");
  const [topScorerValue, setTopScorerValue] = useState("");
  const [activeTab, setActiveTab] = useState("buy");

  const championWildcard = myWildcards?.wildcards.find(
    (w) => w.wildcardType === "champion" && w.status === "purchased"
  );
  const topScorerWildcard = myWildcards?.wildcards.find(
    (w) => w.wildcardType === "top_scorer" && w.status === "purchased"
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAF9] py-8">
        <div className="max-w-4xl mx-auto px-4 text-center py-20">
          <Sparkles className="w-16 h-16 text-[#FFD700] mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-[#1A2B1E] mb-2">Comodines</h1>
          <p className="text-[#5A7062] mb-6">
            Inicia sesion para comprar y usar comodines
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <Sparkles className="w-12 h-12 text-[#FFD700] mx-auto mb-3" />
          <h1 className="text-3xl font-bold text-[#1A2B1E] mb-2">Comodines</h1>
          <p className="text-[#5A7062]">
            Cambia tu seleccion campeona o goleador despues del registro. Solo una vez por torneo.
          </p>
        </div>

        {/* Current Picks */}
        {myWildcards?.currentPicks && (
          <Card className="border-0 shadow-lg mb-8 bg-gradient-to-r from-[#0A1F14] to-[#1B7A4E]">
            <CardContent className="p-6">
              <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#FFD700]" />
                Tus Predicciones Actuales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Crown className="w-4 h-4 text-[#FFD700]" />
                    <span className="text-gray-300 text-sm">Campeon</span>
                  </div>
                  <p className="text-white font-bold text-lg">
                    {myWildcards.currentPicks.champion || "No seleccionado"}
                  </p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-[#FF6B35]" />
                    <span className="text-gray-300 text-sm">Goleador</span>
                  </div>
                  <p className="text-white font-bold text-lg">
                    {myWildcards.currentPicks.topScorer || "No seleccionado"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white border border-[#D1E7DD] mb-6">
            <TabsTrigger value="buy" className="data-[state=active]:bg-[#0A4D2E] data-[state=active]:text-white">
              <ShoppingCart className="w-4 h-4 mr-1" />
              Comprar
            </TabsTrigger>
            <TabsTrigger value="use" className="data-[state=active]:bg-[#0A4D2E] data-[state=active]:text-white">
              <Sparkles className="w-4 h-4 mr-1" />
              Usar
            </TabsTrigger>
          </TabsList>

          {/* Buy Tab */}
          <TabsContent value="buy" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Champion Wildcard */}
              <Card className={`border-0 shadow-lg ${!myWildcards?.canBuyChampion ? "opacity-60" : ""}`}>
                <CardHeader className="bg-gradient-to-r from-[#FFD700]/20 to-[#FFD700]/5 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Crown className="w-5 h-5 text-[#FFD700]" />
                    Comodin Campeon
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-[#5A7062] text-sm mb-4">
                    Cambia tu seleccion campeona una vez. Valida +300 puntos si aciertas.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#1A2B1E]">
                      ${pricing?.championWildcard.toFixed(2)}
                    </span>
                    <Button
                      onClick={() => purchaseMutation.mutate({ wildcardType: "champion" })}
                      disabled={!myWildcards?.canBuyChampion || purchaseMutation.isPending}
                      className="bg-[#FFD700] hover:bg-[#E5C100] text-[#1A2B1E] font-semibold"
                    >
                      {purchaseMutation.isPending ? "..." : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-1" />
                          Comprar
                        </>
                      )}
                    </Button>
                  </div>
                  {!myWildcards?.canBuyChampion && (
                    <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      Ya compraste este comodin
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Top Scorer Wildcard */}
              <Card className={`border-0 shadow-lg ${!myWildcards?.canBuyTopScorer ? "opacity-60" : ""}`}>
                <CardHeader className="bg-gradient-to-r from-[#FF6B35]/20 to-[#FF6B35]/5 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Zap className="w-5 h-5 text-[#FF6B35]" />
                    Comodin Goleador
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-[#5A7062] text-sm mb-4">
                    Cambia tu seleccion de goleador una vez. Valida +300 puntos si aciertas.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#1A2B1E]">
                      ${pricing?.topScorerWildcard.toFixed(2)}
                    </span>
                    <Button
                      onClick={() => purchaseMutation.mutate({ wildcardType: "top_scorer" })}
                      disabled={!myWildcards?.canBuyTopScorer || purchaseMutation.isPending}
                      className="bg-[#FF6B35] hover:bg-[#E55A2B] text-white font-semibold"
                    >
                      {purchaseMutation.isPending ? "..." : (
                        <>
                          <ShoppingCart className="w-4 h-4 mr-1" />
                          Comprar
                        </>
                      )}
                    </Button>
                  </div>
                  {!myWildcards?.canBuyTopScorer && (
                    <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      Ya compraste este comodin
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Bundle */}
            <Card className="border-0 shadow-lg border-t-4 border-t-[#1B7A4E]">
              <CardContent className="p-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="font-bold text-[#1A2B1E] text-lg flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-[#1B7A4E]" />
                      Pack Comodines (Ambos)
                    </h3>
                    <p className="text-[#5A7062] text-sm">
                      Compra ambos comodines y ahorra. Campeon + Goleador.
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 line-through text-sm">
                      ${((pricing?.championWildcard || 0) + (pricing?.topScorerWildcard || 0)).toFixed(2)}
                    </p>
                    <p className="text-3xl font-bold text-[#1B7A4E]">
                      ${pricing?.bundlePrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Use Tab */}
          <TabsContent value="use" className="space-y-6">
            {/* Use Champion Wildcard */}
            {championWildcard ? (
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-[#FFD700]/20 to-[#FFD700]/5 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Crown className="w-5 h-5 text-[#FFD700]" />
                    Usar Comodin - Campeon
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-[#5A7062] text-sm mb-4">
                    Selecciona tu nuevo campeon. Esta accion es irreversible.
                  </p>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ej: Argentina, Brasil, Francia..."
                      value={championValue}
                      onChange={(e) => setChampionValue(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      onClick={() => {
                        if (!championValue.trim()) return;
                        useMutation_.mutate(
                          { wildcardId: championWildcard.id, newValue: championValue.trim() },
                          { onSuccess: () => setChampionValue("") }
                        );
                      }}
                      disabled={!championValue.trim() || useMutation_.isPending}
                      className="bg-[#FFD700] hover:bg-[#E5C100] text-[#1A2B1E] font-semibold"
                    >
                      {useMutation_.isPending ? "..." : (
                        <>
                          <ArrowRight className="w-4 h-4 mr-1" />
                          Cambiar
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 shadow-lg opacity-60">
                <CardContent className="p-6 text-center">
                  <Crown className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400">No tienes un comodin de campeon activo</p>
                </CardContent>
              </Card>
            )}

            {/* Use Top Scorer Wildcard */}
            {topScorerWildcard ? (
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-[#FF6B35]/20 to-[#FF6B35]/5 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Zap className="w-5 h-5 text-[#FF6B35]" />
                    Usar Comodin - Goleador
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-[#5A7062] text-sm mb-4">
                    Selecciona tu nuevo goleador. Esta accion es irreversible.
                  </p>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ej: Kylian Mbappe, Erling Haaland..."
                      value={topScorerValue}
                      onChange={(e) => setTopScorerValue(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      onClick={() => {
                        if (!topScorerValue.trim()) return;
                        useMutation_.mutate(
                          { wildcardId: topScorerWildcard.id, newValue: topScorerValue.trim() },
                          { onSuccess: () => setTopScorerValue("") }
                        );
                      }}
                      disabled={!topScorerValue.trim() || useMutation_.isPending}
                      className="bg-[#FF6B35] hover:bg-[#E55A2B] text-white font-semibold"
                    >
                      {useMutation_.isPending ? "..." : (
                        <>
                          <ArrowRight className="w-4 h-4 mr-1" />
                          Cambiar
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 shadow-lg opacity-60">
                <CardContent className="p-6 text-center">
                  <Zap className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400">No tienes un comodin de goleador activo</p>
                </CardContent>
              </Card>
            )}

            {/* Used Wildcards History */}
            {myWildcards?.wildcards.filter((w) => w.status === "used").length ? (
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Historial de Comodines Usados
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-2">
                    {myWildcards.wildcards
                      .filter((w) => w.status === "used")
                      .map((w) => (
                        <div
                          key={w.id}
                          className="flex items-center justify-between bg-green-50 p-3 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-[#1A2B1E]">
                              {w.wildcardType === "champion" ? "Campeon" : "Goleador"}
                            </p>
                            <p className="text-sm text-[#5A7062]">
                              De: {w.originalValue} → {w.newValue}
                            </p>
                          </div>
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            ) : null}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
