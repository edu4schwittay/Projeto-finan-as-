import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const monthlyData = [
  { mes: "Jan", receitas: 8200, despesas: 5100 },
  { mes: "Fev", receitas: 7600, despesas: 4800 },
  { mes: "Mar", receitas: 9400, despesas: 6200 },
  { mes: "Abr", receitas: 8900, despesas: 5900 },
  { mes: "Mai", receitas: 11200, despesas: 7100 },
  { mes: "Jun", receitas: 10500, despesas: 6800 },
];

const recentTransactions = [
  { id: 1, desc: "Salário Junho", category: "Salário", type: "receita", value: 8500, date: "01/06/2026", account: "Banco do Brasil" },
  { id: 2, desc: "Supermercado Extra", category: "Alimentação", type: "despesa", value: 320.5, date: "03/06/2026", account: "Carteira" },
  { id: 3, desc: "Netflix", category: "Entretenimento", type: "despesa", value: 39.9, date: "05/06/2026", account: "Nubank" },
  { id: 4, desc: "Freelance Design", category: "Renda Extra", type: "receita", value: 1200, date: "07/06/2026", account: "Nubank" },
  { id: 5, desc: "Aluguel", category: "Moradia", type: "despesa", value: 1800, date: "10/06/2026", account: "Banco do Brasil" },
  { id: 6, desc: "Farmácia", category: "Saúde", type: "despesa", value: 87.4, date: "12/06/2026", account: "Carteira" },
];

const fmt = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Dashboard() {
  const totalReceitas = 19700;
  const totalDespesas = 13180;
  const saldo = totalReceitas - totalDespesas;

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Dashboard</h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
          Visão geral financeira — Junho 2026
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard
          label="Saldo Atual"
          value={fmt(saldo)}
          icon={<Wallet size={20} />}
          iconBg="#EFF6FF"
          iconColor="var(--primary)"
          badge={`+${((saldo / totalReceitas) * 100).toFixed(1)}% das receitas`}
          badgeColor="var(--primary)"
        />
        <KpiCard
          label="Total de Receitas"
          value={fmt(totalReceitas)}
          icon={<TrendingUp size={20} />}
          iconBg="var(--income-bg)"
          iconColor="var(--income)"
          badge="↑ 12% vs mês anterior"
          badgeColor="var(--income)"
        />
        <KpiCard
          label="Total de Despesas"
          value={fmt(totalDespesas)}
          icon={<TrendingDown size={20} />}
          iconBg="var(--expense-bg)"
          iconColor="var(--expense)"
          badge="↑ 8% vs mês anterior"
          badgeColor="var(--expense)"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div
          className="lg:col-span-3 rounded-2xl p-6"
          style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
        >
          <h2 className="text-base font-semibold mb-1" style={{ color: "var(--foreground)" }}>
            Evolução Mensal
          </h2>
          <p className="text-xs mb-5" style={{ color: "var(--muted-foreground)" }}>
            Receitas vs Despesas (Jan–Jun 2026)
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradReceita" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16A34A" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradDespesa" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#DC2626" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v: number, name: string) => [fmt(v), name === "receitas" ? "Receitas" : "Despesas"]}
                contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12 }}
              />
              <Area type="monotone" dataKey="receitas" stroke="#16A34A" strokeWidth={2} fill="url(#gradReceita)" name="receitas" />
              <Area type="monotone" dataKey="despesas" stroke="#DC2626" strokeWidth={2} fill="url(#gradDespesa)" name="despesas" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div
          className="lg:col-span-2 rounded-2xl p-6"
          style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
        >
          <h2 className="text-base font-semibold mb-1" style={{ color: "var(--foreground)" }}>
            Comparativo Mensal
          </h2>
          <p className="text-xs mb-5" style={{ color: "var(--muted-foreground)" }}>
            Barras por mês
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(v: number, name: string) => [fmt(v), name === "receitas" ? "Receitas" : "Despesas"]}
                contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12 }}
              />
              <Legend iconType="circle" iconSize={8} formatter={(v) => v === "receitas" ? "Receitas" : "Despesas"} />
              <Bar dataKey="receitas" fill="#16A34A" radius={[4, 4, 0, 0]} />
              <Bar dataKey="despesas" fill="#DC2626" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent transactions */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
      >
        <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid var(--border)" }}>
          <div>
            <h2 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Últimas Transações</h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>6 transações recentes</p>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "var(--background)" }}>
              {["Descrição", "Categoria", "Conta", "Data", "Valor"].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentTransactions.map((tx, i) => (
              <tr
                key={tx.id}
                style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: tx.type === "receita" ? "var(--income-bg)" : "var(--expense-bg)",
                      }}
                    >
                      {tx.type === "receita"
                        ? <ArrowUpRight size={14} style={{ color: "var(--income)" }} />
                        : <ArrowDownRight size={14} style={{ color: "var(--expense)" }} />}
                    </div>
                    <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{tx.desc}</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: "var(--muted)", color: "var(--muted-foreground)" }}
                  >
                    {tx.category}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-sm" style={{ color: "var(--muted-foreground)" }}>{tx.account}</td>
                <td className="px-6 py-3.5 text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>{tx.date}</td>
                <td className="px-6 py-3.5">
                  <span
                    className="text-sm font-semibold"
                    style={{ color: tx.type === "receita" ? "var(--income)" : "var(--expense)" }}
                  >
                    {tx.type === "receita" ? "+" : "-"}{fmt(tx.value)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KpiCard({
  label, value, icon, iconBg, iconColor, badge, badgeColor,
}: {
  label: string; value: string; icon: React.ReactNode;
  iconBg: string; iconColor: string; badge: string; badgeColor: string;
}) {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>
            {label}
          </p>
          <p className="text-2xl font-bold mt-1.5" style={{ color: "var(--foreground)" }}>{value}</p>
        </div>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {icon}
        </div>
      </div>
      <p className="text-xs mt-3 font-medium" style={{ color: badgeColor }}>{badge}</p>
    </div>
  );
}
