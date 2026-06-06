import { useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, Lock, Globe, Plus, Search, AlertCircle } from "lucide-react";

export default function Pools() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const [tab, setTab] = useState<"all" | "my">("all");
  const [search, setSearch] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [newPool, setNewPool] = useState({ name: "", type: "public" as "public" | "private", maxMembers: 100 });

  const { data: allPools, isLoading: loadingAll } = trpc.pools.list.useQuery(
    search ? { search } : undefined,
    { enabled: tab === "all" }
  );
  const { data: myPools, isLoading: loadingMy } = trpc.pools.myPools.useQuery(
    undefined,
    { enabled: tab === "my" && isAuthenticated }
  );

  const createPool = trpc.pools.create.useMutation({
    onSuccess: () => {
      utils.pools.list.invalidate();
      utils.pools.myPools.invalidate();
      setShowCreate(false);
      setNewPool({ name: "", type: "public", maxMembers: 100 });
    },
  });

  const joinPool = trpc.pools.join.useMutation({
    onSuccess: () => {
      utils.pools.myPools.invalidate();
      setShowJoin(false);
      setJoinCode("");
    },
  });

  const pools = tab === "all" ? allPools : myPools;
  const isLoading = tab === "all" ? loadingAll : loadingMy;

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F8FAF9]">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-[#8BA396] mx-auto mb-4" />
            <h2 className="text-xl font-bold text-[#1A2B1E] mb-2">Inicia Sesión</h2>
            <p className="text-[#5A7062] mb-4">Necesitas iniciar sesión para ver y unirte a pools</p>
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-[#1A2B1E] flex items-center gap-2">
            <Users className="w-8 h-8 text-[#0A4D2E]" />
            {t.pools.title}
          </h1>
          <div className="flex gap-2">
            <Button onClick={() => setShowJoin(true)} variant="outline" className="border-[#0A4D2E] text-[#0A4D2E]">
              {t.pools.joinPool}
            </Button>
            <Button onClick={() => setShowCreate(true)} className="bg-[#0A4D2E] hover:bg-[#063D22] text-white">
              <Plus className="w-4 h-4 mr-1" />
              {t.pools.create}
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === "all" ? "bg-[#0A4D2E] text-white" : "bg-white text-[#5A7062] hover:bg-[#E5EBE7]"
            }`}
          >
            <Globe className="w-4 h-4 inline mr-1" />
            {t.common.all}
          </button>
          <button
            onClick={() => setTab("my")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === "my" ? "bg-[#0A4D2E] text-white" : "bg-white text-[#5A7062] hover:bg-[#E5EBE7]"
            }`}
          >
            <Users className="w-4 h-4 inline mr-1" />
            {t.pools.myPools}
          </button>
        </div>

        {/* Search */}
        {tab === "all" && (
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8BA396]" />
            <Input
              placeholder="Buscar pools..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white"
            />
          </div>
        )}

        {/* Pool List */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        ) : pools?.length === 0 ? (
          <div className="text-center py-20 text-[#8BA396] bg-white rounded-xl">
            <Users className="w-12 h-12 mx-auto mb-3" />
            <p className="text-lg">No hay pools {tab === "my" ? "a los que pertenezcas" : "disponibles"}</p>
            {tab === "my" && (
              <Button onClick={() => setTab("all")} variant="outline" className="mt-4">
                Explorar Pools
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {pools?.map((pool: any) => (
              <Card key={pool.id} className="border-0 shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-[#1A2B1E] text-lg">{pool.name}</h3>
                        {pool.type === "private" ? (
                          <Badge variant="outline" className="text-[#EF4444] border-[#EF4444]">
                            <Lock className="w-3 h-3 mr-1" />
                            {t.pools.private}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-[#22C55E] border-[#22C55E]">
                            <Globe className="w-3 h-3 mr-1" />
                            {t.pools.public}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-[#5A7062]">
                        <span>{pool.memberCount ?? 0} {t.pools.members}</span>
                        {pool.entryFee > 0 && (
                          <span className="text-[#FF6B35] font-semibold">${pool.entryFee} {t.pools.entryFee}</span>
                        )}
                        <span>Código: <strong className="text-[#1A2B1E]">{pool.code}</strong></span>
                      </div>
                    </div>
                    <Button size="sm" className="bg-[#0A4D2E] hover:bg-[#063D22] text-white shrink-0">
                      {t.pools.join}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Create Pool Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.pools.create}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-[#1A2B1E] mb-1 block">{t.pools.poolName}</label>
              <Input
                value={newPool.name}
                onChange={(e) => setNewPool({ ...newPool, name: e.target.value })}
                placeholder="Mi Pool Mundialista"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#1A2B1E] mb-1 block">Tipo</label>
              <Select
                value={newPool.type}
                onValueChange={(v: "public" | "private") => setNewPool({ ...newPool, type: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">{t.pools.public}</SelectItem>
                  <SelectItem value="private">{t.pools.private}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-[#1A2B1E] mb-1 block">{t.pools.maxMembers}</label>
              <Input
                type="number"
                value={newPool.maxMembers}
                onChange={(e) => setNewPool({ ...newPool, maxMembers: Number(e.target.value) })}
                min={2}
                max={1000}
              />
            </div>
            <Button
              className="w-full bg-[#0A4D2E] hover:bg-[#063D22] text-white"
              onClick={() => {
                if (newPool.name.length >= 3) {
                  createPool.mutate({ name: newPool.name, type: newPool.type, entryFee: 0, maxMembers: newPool.maxMembers });
                }
              }}
              disabled={createPool.isPending || newPool.name.length < 3}
            >
              {createPool.isPending ? "Creando..." : t.pools.create}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Join Pool Dialog */}
      <Dialog open={showJoin} onOpenChange={setShowJoin}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.pools.joinPool}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-[#1A2B1E] mb-1 block">{t.pools.joinCode}</label>
              <Input
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="ABC123"
                maxLength={6}
              />
            </div>
            <Button
              className="w-full bg-[#0A4D2E] hover:bg-[#063D22] text-white"
              onClick={() => {
                if (joinCode.length === 6) joinPool.mutate({ code: joinCode });
              }}
              disabled={joinPool.isPending || joinCode.length !== 6}
            >
              {joinPool.isPending ? "Uniendo..." : t.pools.joinPool}
            </Button>
            {joinPool.isError && (
              <p className="text-sm text-[#EF4444] text-center">{joinPool.error.message}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
