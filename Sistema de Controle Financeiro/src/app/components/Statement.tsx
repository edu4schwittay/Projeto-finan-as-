import { useState } from "react";
import { Filter, ArrowUpRight, ArrowDownRight, Download } from "lucide-react";

const allTransactions = [
  { id: 1, type: "receita", value: 8500, category: "Salário", account: "Banco do Brasil", date: "2026-06-01", description: "Salário junho" },
  { id: 2, type: "despesa", value: 320.5, category: "Alimentação", account: "Carteira", date: "2026-06-03", description: "Supermercado Extra" },
  { id: 3, type: "despesa", value: 39.9, category: "Entretenimento", account: "Nubank", date: "2026-06-05", description: "Assinatura Netflix" },
  { id: 4, type: "receita", value: 1200, category: "Renda Extra", account: "Nubank", date: "2026-06-07", description: "Freelance Design" },
  { id: 5, type: "despesa", value: 1800, category: "Moradia", account: "Banco do Brasil", date: "2026-06-10", description: "Aluguel" },
  { id: 6, type: "despesa", value: 87.4, category: "Saúde", account: "Carteira", date: "2026-06-12", description: "Farmácia" },
  { id: 7, type: "despesa", value: 156.8, category: "Transporte", account: "Nubank", date: "2026-06-14", description: "Combustível" },
  { id: 8, type: "receita", value: 450, category: "Renda Extra", account: "Nubank", date: "2026-06-16", description: "Venda online" },
  { id: 9, type: "despesa", value: 89.9, category: "Entretenimento", account: "Nubank", date: "2026-06-17", description: "Spotify + iCloud" },
  { id: 10, type: "despesa", value: 230, category: "Alimentação", account: "Carteira", date: "2026-06-18", description: "Restaurantes" },
  { id: 11, type: "receita", value: 7600, category: "Salário", account: "Banco do Brasil", date: "2026-05-01", description: "Salário maio" },
  { id: 12, type: "despesa", value: 290, category: "Alimentação", account: "Carteira", date: "2026-05-04", description: "Supermercado" },
  { id: 13, type: "despesa", value: 1800, category: "Moradia", account: "Banco do Brasil", date: "2026-05-10", description: "Aluguel" },
  { id: 14, type: "receita", value: 600, category: "Renda Extra", account: "Nubank", date: "2026-05-20", description: "Consultoria" },
];

const categories = ["Todas", "Salário", "Renda Extra", "Alimentação", "Transporte", "Moradia", "Saúde", "Entretenimento"];
const accounts = ["Todas", "Banco do Brasil", "Nubank", "Carteira"];
const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Statement() {
  const [dateFrom, setDateFrom] = useState("2026-06-01");
  const [dateTo, setDateTo] = useState("2026-06-18");
  const [filterCategory, setFilterCategory] = useState("Todas");
  const [filterAccount, setFilterAccount] = useState("Todas");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = allTransactions.filter((t) => {
    const inDate = t.date >= dateFrom && t.date <= dateTo;
    const inCat = filterCategory === "Todas" || t.category === filterCategory;
    const inAcc = filterAccount === "Todas" || t.account === filterAccount;
    return inDate && inCat && inAcc;
  }).sort((a, b) => b.date.localeCompare(a.date));

  const totalReceitas = filtered.filter((t) => t.type === "receita").reduce((s, t) => s + t.value, 0);
  const totalDespesas = filtered.filter((t) => t.type === "despesa").reduce((s, t) => s + t.value, 0);
  const saldo = totalReceitas - totalDespesas;

  let runningBalance = saldo;
  const rows = filtered.map((t) => {
    const balance = runningBalance;
    runningBalance -= t.type === "receita" ? t.value : -t.value;
    return { ...t, balance };
  });

  const inputStyle: React.CSSProperties = {
    padding: "8px 12px", borderRadius: 10, border: "1px solid var(--border)",
    backgroundColor: "var(--input-background)", color: "var(--foreground)", fontSize: 13, outline: "none",
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Extrato / Fluxo de Caixa</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>Movimentações detalhadas com saldo progressivo</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer border transition-all"
            style={{ borderColor: showFilters ? "var(--primary)" : "var(--border)", color: showFilters ? "var(--primary)" : "var(--muted-foreground)", backgroundColor: showFilters ? "#EFF6FF" : "var(--card)" }}>
            <Filter size={15} /> Filtros
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer hover:opacity-90 text-white"
            style={{ backgroundColor: "var(--primary)" }}>
            <Download size={15} /> Exportar
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="rounded-2xl p-5" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>Data inicial</label>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} style={{ ...inputStyle, width: "100%" }} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>Data final</label>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} style={{ ...inputStyle, width: "100%" }} />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>Categoria</label>
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} style={{ ...inputStyle, width: "100%" }}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>Conta</label>
              <select value={filterAccount} onChange={(e) => setFilterAccount(e.target.value)} style={{ ...inputStyle, width: "100%" }}>
                {accounts.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Receitas", value: fmt(totalReceitas), color: "var(--income)", bg: "var(--income-bg)" },
          { label: "Despesas", value: fmt(totalDespesas), color: "var(--expense)", bg: "var(--expense-bg)" },
          { label: "Saldo do Período", value: fmt(saldo), color: saldo >= 0 ? "var(--income)" : "var(--expense)", bg: saldo >= 0 ? "var(--income-bg)" : "var(--expense-bg)" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl p-4" style={{ backgroundColor: s.bg, border: `1px solid ${s.color}30` }}>
            <p className="text-xs font-medium" style={{ color: s.color }}>{s.label}</p>
            <p className="text-xl font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Statement table */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="px-6 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
          <p className="text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
            {filtered.length} movimentações encontradas
          </p>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "var(--background)" }}>
              {["Data", "Descrição", "Categoria", "Conta", "Valor", "Saldo"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((t, i) => (
              <tr key={t.id} style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3.5 text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>
                  {new Date(t.date).toLocaleDateString("pt-BR")}
                </td>
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: t.type === "receita" ? "var(--income-bg)" : "var(--expense-bg)" }}>
                      {t.type === "receita"
                        ? <ArrowUpRight size={12} style={{ color: "var(--income)" }} />
                        : <ArrowDownRight size={12} style={{ color: "var(--expense)" }} />}
                    </div>
                    <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{t.description}</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span className="px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: "var(--muted)", color: "var(--muted-foreground)" }}>{t.category}</span>
                </td>
                <td className="px-6 py-3.5 text-xs" style={{ color: "var(--muted-foreground)" }}>{t.account}</td>
                <td className="px-6 py-3.5">
                  <span className="text-sm font-semibold" style={{ color: t.type === "receita" ? "var(--income)" : "var(--expense)" }}>
                    {t.type === "receita" ? "+" : "-"}{fmt(t.value)}
                  </span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm font-semibold" style={{ color: t.balance >= 0 ? "var(--income)" : "var(--expense)", fontFamily: "var(--font-mono)" }}>
                    {fmt(t.balance)}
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
