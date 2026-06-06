import { Link } from "react-router";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getTeamsByGroup, groupLetters } from "@/data/teams";
import Flag from "@/components/Flag";
import {
  Trophy, Calendar, TrendingUp, Coins, ChevronRight,
  Users, Swords, BarChart3, Zap, Globe, BookOpen, PiggyBank,
} from "lucide-react";
import { useEffect, useState } from "react";

function Countdown() {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date("2026-06-11T12:00:00-05:00").getTime();
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const boxes = [
    { value: timeLeft.days, label: t.countdown.days },
    { value: timeLeft.hours, label: t.countdown.hours },
    { value: timeLeft.minutes, label: t.countdown.minutes },
    { value: timeLeft.seconds, label: t.countdown.seconds },
  ];

  return (
    <div className="bg-[#0A4D2E] py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-white text-2xl font-bold mb-8">{t.countdown.title}</h2>
        <div className="flex justify-center gap-4 md:gap-6">
          {boxes.map((box) => (
            <div key={box.label} className="bg-white/10 backdrop-blur rounded-xl px-4 py-3 md:px-6 md:py-4 min-w-[70px] md:min-w-[90px]">
              <div className="text-[#FFD700] text-3xl md:text-5xl font-bold font-mono">
                {String(box.value).padStart(2, "0")}
              </div>
              <div className="text-white/70 text-xs md:text-sm mt-1">{box.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const { data: paymentStats } = trpc.payments.stats.useQuery(undefined, { retry: false });

  // Static groups data (always visible)
  const staticGroups = getTeamsByGroup();
  const staticGroupLetters = groupLetters;

  // Separate prize pools per category
  const prizePools = paymentStats?.prizePools ?? {};
  const totalPrizePool = Object.values(prizePools).reduce((a, b) => a + b, 0);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src="/hero-bg.jpg" alt="Stadium" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1F14]/80 via-[#0A1F14]/60 to-[#0A1F14]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          {/* Trophy */}
          <div className="mb-6 flex justify-center">
            <img
              src="/trophy.png"
              alt="World Cup Trophy"
              className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-2xl animate-bounce"
              style={{ animationDuration: "3s" }}
            />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4 tracking-tight">
            {t.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-8">
            {t.hero.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to={isAuthenticated ? "/predictions" : "/pricing"}>
              <Button
                size="lg"
                className="bg-[#FF6B35] hover:bg-[#E55A2B] text-white font-bold px-8 py-6 text-lg rounded-xl shadow-lg shadow-[#FF6B35]/30 hover:shadow-[#FF6B35]/50 transition-all hover:scale-105"
              >
                <Zap className="w-5 h-5 mr-2" />
                {t.hero.ctaPrimary}
              </Button>
            </Link>
            <Link to="/rules">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg rounded-xl"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                {t.hero.ctaSecondary}
              </Button>
            </Link>
          </div>

          {/* Prize Pool Banner */}
          <div className="mb-8 inline-flex items-center gap-3 bg-[#FFD700]/20 backdrop-blur rounded-2xl px-6 py-3 border border-[#FFD700]/30">
            <PiggyBank className="w-6 h-6 text-[#FFD700]" />
            <div>
              <div className="text-[#FFD700] font-bold text-xl">${totalPrizePool.toLocaleString()} USD</div>
              <div className="text-white/50 text-xs">Pozo Acumulado Público · 90% reparte entre ganadores</div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {[
              { icon: Users, value: "48", label: t.hero.stats.teams },
              { icon: Calendar, value: "104", label: t.hero.stats.matches },
              { icon: Globe, value: "12", label: t.hero.stats.groups },
              { icon: Trophy, value: `${paymentStats?.totalPayments ?? 0}+`, label: t.hero.stats.prizes },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur rounded-xl px-6 py-3 flex items-center gap-3">
                <stat.icon className="w-5 h-5 text-[#FFD700]" />
                <div>
                  <div className="text-white font-bold text-lg">{stat.value}</div>
                  <div className="text-white/60 text-xs">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B1E] text-center mb-12">
            {t.howItWorks.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {t.howItWorks.steps.map((step: { title: string; desc: string }, i: number) => {
              const icons = [Coins, Calendar, TrendingUp, Trophy];
              const Icon = icons[i];
              return (
                <Card key={i} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-[#0A4D2E] rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-[#FFD700]" />
                    </div>
                    <div className="text-[#FF6B35] font-bold text-sm mb-2">{String(i + 1).padStart(2, "0")}</div>
                    <h3 className="text-[#1A2B1E] font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-[#5A7062] text-sm">{step.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Groups Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B1E] text-center mb-3">
            {t.groups.title}
          </h2>
          <p className="text-[#5A7062] text-center mb-10">{t.groups.subtitle}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {staticGroupLetters.map((letter) => {
              const teams = staticGroups[letter] ?? [];
              return (
                <Link to={`/groups`} key={letter}>
                  <Card className="bg-[#F8FAF9] border border-[#E5EBE7] hover:border-[#0A4D2E] hover:shadow-md transition-all cursor-pointer group">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[#0A4D2E] font-bold text-lg">Grupo {letter}</span>
                        <ChevronRight className="w-4 h-4 text-[#8BA396] group-hover:text-[#0A4D2E] transition-colors" />
                      </div>
                      <div className="flex gap-2 flex-wrap items-center">
                        {teams.map((team, idx) => (
                          <span key={`${letter}-${idx}`} title={team.name}>
                            <Flag isoCode={team.isoCode} name={team.name} size={36} />
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 flex gap-1 flex-wrap">
                        {teams.map((team, idx) => (
                          <span key={`${letter}-n-${idx}`} className="text-[10px] text-[#5A7062]">{team.name}{idx < teams.length - 1 ? " ·" : ""}</span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link to="/groups">
              <Button variant="outline" className="border-[#0A4D2E] text-[#0A4D2E] hover:bg-[#0A4D2E] hover:text-white">
                {t.groups.viewAll}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-[#0A1F14]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-3">
            {t.pricing.title}
          </h2>
          <p className="text-white/60 text-center mb-10">{t.pricing.subtitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { plan: "Free", price: 0, color: "#22C55E" },
              { plan: "Bronze", price: 4.99, color: "#E65100" },
              { plan: "Silver", price: 9.99, color: "#616161" },
              { plan: "Gold", price: 14.99, color: "#F57F17", popular: true },
              { plan: "Platinum", price: 19.99, color: "#1565C0" },
            ].map((p) => {
              const poolAmount = prizePools[p.plan.toLowerCase()] ?? 0;
              return (
                <Card
                  key={p.plan}
                  className={`border-0 transition-all hover:-translate-y-1 ${
                    p.popular ? "ring-2 ring-[#FFD700] shadow-xl shadow-[#FFD700]/20" : "shadow-lg"
                  }`}
                  style={{ backgroundColor: "#0D2818" }}
                >
                  <CardContent className="p-5 text-center">
                    {p.popular && (
                      <div className="bg-[#FFD700] text-[#0A1F14] text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block">
                        Mas Popular
                      </div>
                    )}
                    <div className="text-white font-bold text-lg mb-1">{p.plan}</div>
                    <div className="text-3xl font-bold text-white mb-1">
                      ${p.price.toFixed(2)}
                    </div>
                    <div className="text-white/50 text-xs mb-3">por entrada</div>
                    {p.price > 0 && (
                      <div className="text-xs text-white/40 mb-3">
                        Pozo: ${poolAmount.toLocaleString()}
                      </div>
                    )}
                    <Link to="/pricing">
                      <Button
                        size="sm"
                        className="w-full font-semibold"
                        style={{ backgroundColor: p.color, color: "white" }}
                      >
                        Ver Detalles
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leaderboard by Category */}
      <section className="py-20 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A2B1E] text-center mb-2">
            Ganadores por Categoria
          </h2>
          <p className="text-[#5A7062] text-center mb-8">
            Cada plan compite independientemente. 4 ganadores, 4 premios.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {([
              { plan: "platinum" as const, name: "Platinum", price: 19.99, color: "#1565C0", bg: "from-[#E3F2FD] to-white", border: "border-[#1565C0]/30" },
              { plan: "gold" as const, name: "Gold", price: 14.99, color: "#F57F17", bg: "from-[#FFF8E1] to-white", border: "border-[#F57F17]/30" },
              { plan: "silver" as const, name: "Silver", price: 9.99, color: "#616161", bg: "from-[#F5F5F5] to-white", border: "border-[#616161]/30" },
              { plan: "bronze" as const, name: "Bronze", price: 4.99, color: "#E65100", bg: "from-[#FFF3E0] to-white", border: "border-[#E65100]/30" },
            ]).map((cat) => {
              const planPool = prizePools[cat.plan] ?? 0;
              const prize = planPool; // Winner takes 100% of their category pool
              return (
                <Card key={cat.plan} className={`border-0 shadow-lg bg-gradient-to-b ${cat.bg} ${cat.border} border`}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-[#1A2B1E] text-lg">{cat.name}</span>
                      <span className="text-sm font-bold text-[#8BA396]">${cat.price.toFixed(2)}</span>
                    </div>
                    <div className="bg-white/60 rounded-lg px-3 py-2 mb-3 text-center">
                      <div className="text-[10px] text-[#8BA396] uppercase">El ganador se lleva</div>
                      <div className="text-xl font-bold text-[#0A4D2E]">${prize.toLocaleString()}</div>
                      <div className="text-[10px] text-[#22C55E]">100% del pozo {cat.name}</div>
                    </div>
                    <div className="space-y-2">
                      {[1, 2, 3].map((pos) => (
                        <div key={pos} className="flex items-center gap-2 bg-white/50 rounded-lg px-3 py-2">
                          <span className={`font-bold text-sm ${pos === 1 ? "text-[#FFD700]" : pos === 2 ? "text-[#C0C0C0]" : "text-[#CD7F32]"}`}>#{pos}</span>
                          <div className="w-6 h-6 bg-[#E5EBE7] rounded-full flex items-center justify-center">
                            <Users className="w-3 h-3 text-[#8BA396]" />
                          </div>
                          <span className="text-sm text-[#5A7062] truncate flex-1">
                            {pos === 1 ? "Tu nombre aqui" : `Posicion ${pos}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <Link to="/leaderboard">
              <Button className="bg-[#0A4D2E] hover:bg-[#063D22] text-white font-semibold px-6">
                <BarChart3 className="w-4 h-4 mr-2" />
                Ver Tablas Completas por Categoria
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#FF6B35]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para Ganar?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Únete a miles de fanáticos del fútbol y compite por grandes premios
          </p>
          <Link to="/pricing">
            <Button
              size="lg"
              className="bg-white text-[#FF6B35] hover:bg-gray-100 font-bold px-10 py-6 text-lg rounded-xl shadow-lg"
            >
              <Swords className="w-5 h-5 mr-2" />
              Unirme al Pool
            </Button>
          </Link>
        </div>
      </section>

      {/* Countdown */}
      <Countdown />
    </div>
  );
}
