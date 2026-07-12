import { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";
import { TrendingUp, TrendingDown, Wallet, Calendar } from "lucide-react";

const expenseByCategory = [
  { name: "Moradia", value: 1800, color: "#9333EA" },
  { name: "Alimentação", value: 550.5, color: "#DC2626" },
  { name: "Transporte", value: 156.8, color: "#EA580C" },
  { name: "Entretenimento", value: 129.8, color: "#7C3AED" },
  { name: "Saúde", value: 87.4, color: "#DB2777" },
  { name: "Outros", value: 89.9, color: "#64748B" },
];

const incomeByCategory = [
  { name: "Salário", value: 8500, color: "#16A34A" },
  { name: "Renda Extra", value: 1650, color: "#0D9488" },
  { name: "Investimentos", value: 320, color: "#2563EB" },
];

const monthlyComparison = [
  { mes: "Jan", receitas: 8200, despesas: 5100, saldo: 3100 },
  { mes: "Fev", receitas: 7600, despesas: 4800, saldo: 2800 },
  { mes: "Mar", receitas: 9400, despesas: 6200, saldo: 3200 },
  { mes: "Abr", receitas: 8900, despesas: 5900, saldo: 3000 },
  { mes: "Mai", receitas: 9200, despesas: 6100, saldo: 3100 },
  { mes: "Jun", receitas: 10470, despesas: 2813.4, saldo: 7656.6 },
];

const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export function Reports() {
  const [period, setPeriod] = useState("jun2026");

  const totalReceitas = incomeByCategory.reduce((s, c) => s + c.value, 0);
  const totalDespesas = expenseByCategory.reduce((s, c) => s + c.value, 0);
  const saldo = totalReceitas - totalDespesas;

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Relatórios</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>Análise financeira consolidada por período</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border" style={{ borderColor: "var(--border)", backgroundColor: "var(--card)" }}>
          <Calendar size={15} style={{ color: "var(--muted-foreground)" }} />
          <select value={period} onChange={(e) => setPeriod(e.target.value)}
            className="text-sm outline-none bg-transparent" style={{ color: "var(--foreground)" }}>
            <option value="jun2026">Junho 2026</option>
            <option value="mai2026">Maio 2026</option>
            <option value="abr2026">Abril 2026</option>
            <option value="q2-2026">2º Trimestre 2026</option>
            <option value="2026">Ano 2026</option>
          </select>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-4">
        <KpiCard label="Total de Receitas" value={fmt(totalReceitas)} icon={<TrendingUp size={18} />} iconBg="var(--income-bg)" iconColor="var(--income)" delta="+12%" positive />
        <KpiCard label="Total de Despesas" value={fmt(totalDespesas)} icon={<TrendingDown size={18} />} iconBg="var(--expense-bg)" iconColor="var(--expense)" delta="+8%" positive={false} />
        <KpiCard label="Saldo do Período" value={fmt(saldo)} icon={<Wallet size={18} />} iconBg="#EFF6FF" iconColor="var(--primary)" delta="+18%" positive />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl p-6" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
          <h2 className="text-base font-semibold mb-1" style={{ color: "var(--foreground)" }}>Despesas por Categoria</h2>
          <p className="text-xs mb-5" style={{ color: "var(--muted-foreground)" }}>Distribuição percentual das despesas</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={expenseByCategory} cx="50%" cy="50%" innerRadius={60} outerRadius={110}
                labelLine={false} label={renderCustomLabel} dataKey="value">
                {expenseByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [fmt(v), "Valor"]} contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12, color: "var(--foreground)" }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl p-6" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
          <h2 className="text-base font-semibold mb-1" style={{ color: "var(--foreground)" }}>Receitas por Categoria</h2>
          <p className="text-xs mb-5" style={{ color: "var(--muted-foreground)" }}>Distribuição das fontes de receita</p>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={incomeByCategory} cx="50%" cy="50%" innerRadius={60} outerRadius={110}
                labelLine={false} label={renderCustomLabel} dataKey="value">
                {incomeByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => [fmt(v), "Valor"]} contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12, color: "var(--foreground)" }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bars chart */}
      <div className="rounded-2xl p-6" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
        <h2 className="text-base font-semibold mb-1" style={{ color: "var(--foreground)" }}>Evolução Semestral</h2>
        <p className="text-xs mb-6" style={{ color: "var(--muted-foreground)" }}>Receitas, despesas e saldo — Jan a Jun 2026</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyComparison} margin={{ top: 0, right: 0, left: -10, bottom: 0 }} barSize={16} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number, name: string) => [fmt(v), name === "receitas" ? "Receitas" : name === "despesas" ? "Despesas" : "Saldo"]}
              contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontSize: 12 }} />
            <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12 }}>{v === "receitas" ? "Receitas" : v === "despesas" ? "Despesas" : "Saldo"}</span>} />
            <Bar dataKey="receitas" fill="#16A34A" radius={[4, 4, 0, 0]} />
            <Bar dataKey="despesas" fill="#DC2626" radius={[4, 4, 0, 0]} />
            <Bar dataKey="saldo" fill="#1D4ED8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detail table */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="px-6 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
          <h2 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>Resumo por Categoria</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "var(--background)" }}>
              {["Categoria", "Tipo", "Total", "% do total"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...expenseByCategory.map((c) => ({ ...c, catType: "despesa" as const })),
              ...incomeByCategory.map((c) => ({ ...c, catType: "receita" as const }))
            ].sort((a, b) => b.value - a.value).map((c, i) => (
              <tr key={c.name} style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                    <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{c.name}</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: c.catType === "receita" ? "var(--income-bg)" : "var(--expense-bg)", color: c.catType === "receita" ? "var(--income)" : "var(--expense)" }}>
                    {c.catType === "receita" ? "Receita" : "Despesa"}
                  </span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm font-semibold" style={{ color: c.catType === "receita" ? "var(--income)" : "var(--expense)" }}>
                    {fmt(c.value)}
                  </span>
                </td>
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: "var(--muted)" }}>
                      <div className="h-1.5 rounded-full" style={{
                        width: `${(c.value / (c.catType === "receita" ? totalReceitas : totalDespesas) * 100).toFixed(0)}%`,
                        backgroundColor: c.color
                      }} />
                    </div>
                    <span className="text-xs w-10 text-right" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>
                      {(c.value / (c.catType === "receita" ? totalReceitas : totalDespesas) * 100).toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KpiCard({ label, value, icon, iconBg, iconColor, delta, positive }: {
  label: string; value: string; icon: React.ReactNode; iconBg: string; iconColor: string; delta: string; positive: boolean;
}) {
  return (
    <div className="rounded-2xl p-5" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>{label}</p>
          <p className="text-2xl font-bold mt-1.5" style={{ color: "var(--foreground)" }}>{value}</p>
        </div>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: iconBg, color: iconColor }}>
          {icon}
        </div>
      </div>
      <p className="text-xs mt-3 font-medium" style={{ color: positive ? "var(--income)" : "var(--expense)" }}>
        {delta} vs período anterior
      </p>
    </div>
  );
}
