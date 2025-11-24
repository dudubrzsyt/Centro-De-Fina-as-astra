import { Layout } from "@/components/Layout";
import { StatCard } from "@/components/StatCard";
import { Wallet, TrendingUp, TrendingDown, DollarSign, PiggyBank, CreditCard } from "lucide-react";
import { Card } from "@/components/ui/card";
import dashboardHero from "@/assets/dashboard-hero.jpg";

const Dashboard = () => {
  return (
    <Layout>
      <div className="space-y-8 animate-fade-in">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl">
          <img 
            src={dashboardHero} 
            alt="Dashboard" 
            className="h-48 w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8">
            <h1 className="text-4xl font-black text-foreground">
              Bem-vindo ao <span className="bg-gradient-primary bg-clip-text text-transparent">A★B Bank</span>
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Gerencie suas finanças com inteligência e estilo
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Saldo Total"
            value="R$ 12.847,50"
            icon={Wallet}
            trend={{ value: "+12.5%", isPositive: true }}
            description="Comparado ao mês anterior"
          />
          <StatCard
            title="Gastos do Mês"
            value="R$ 3.421,00"
            icon={TrendingDown}
            trend={{ value: "-8.2%", isPositive: true }}
            description="Você economizou este mês!"
          />
          <StatCard
            title="Investimentos"
            value="R$ 25.890,00"
            icon={TrendingUp}
            trend={{ value: "+15.3%", isPositive: true }}
            description="Rendimento mensal"
          />
          <StatCard
            title="Receitas"
            value="R$ 8.650,00"
            icon={DollarSign}
            description="Total recebido este mês"
          />
          <StatCard
            title="Poupança"
            value="R$ 5.200,00"
            icon={PiggyBank}
            trend={{ value: "+R$ 500", isPositive: true }}
          />
          <StatCard
            title="Cartões Ativos"
            value="3"
            icon={CreditCard}
            description="Limite disponível: R$ 8.000"
          />
        </div>

        {/* Recent Activity */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <h2 className="mb-4 text-xl font-bold text-foreground">Atividade Recente</h2>
          <div className="space-y-4">
            {[
              { type: "Recebimento", name: "Salário", value: "+ R$ 5.000,00", date: "Hoje, 14:30", positive: true },
              { type: "Pagamento", name: "Netflix", value: "- R$ 39,90", date: "Hoje, 10:15", positive: false },
              { type: "PIX Enviado", name: "João Silva", value: "- R$ 150,00", date: "Ontem, 18:45", positive: false },
              { type: "Investimento", name: "Tesouro Direto", value: "+ R$ 86,50", date: "Ontem, 09:00", positive: true },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
              >
                <div>
                  <p className="font-semibold text-foreground">{activity.name}</p>
                  <p className="text-sm text-muted-foreground">{activity.type} • {activity.date}</p>
                </div>
                <p className={`text-lg font-bold ${activity.positive ? "text-success" : "text-foreground"}`}>
                  {activity.value}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
