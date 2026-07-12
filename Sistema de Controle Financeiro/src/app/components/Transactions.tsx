import { useState } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { Plus, Pencil, Trash2, X, ArrowUpRight, ArrowDownRight, Search } from "lucide-react";

export interface Transaction {
  id: number;
  type: "receita" | "despesa";
  value: number;
  category: string;
  account: string;
  date: string;
  description: string;
}

const initialTransactions: Transaction[] = [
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
];

const categories = ["Salário", "Renda Extra", "Investimentos", "Alimentação", "Transporte", "Moradia", "Saúde", "Entretenimento", "Educação", "Vestuário"];
const accounts = ["Banco do Brasil", "Nubank", "Carteira", "Poupança CEF"];
const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Transactions() {
  const [transactions, setTransactions] = useLocalStorageState<Transaction[]>("financecontrol:transactions", initialTransactions);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | "receita" | "despesa">("all");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [form, setForm] = useState({
    type: "despesa" as "receita" | "despesa",
    value: "", category: categories[3], account: accounts[0], date: "2026-06-18", description: "",
  });

  const filtered = transactions.filter((t) => {
    const matchType = filterType === "all" || t.type === filterType;
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const openNew = () => {
    setEditing(null);
    setForm({ type: "despesa", value: "", category: categories[3], account: accounts[0], date: "2026-06-18", description: "" });
    setShowForm(true);
  };

  const openEdit = (t: Transaction) => {
    setEditing(t);
    setForm({ type: t.type, value: String(t.value), category: t.category, account: t.account, date: t.date, description: t.description });
    setShowForm(true);
  };

  const save = () => {
    if (!form.value || !form.description) return;
    if (editing) {
      setTransactions(transactions.map((t) => t.id === editing.id ? { ...t, ...form, value: parseFloat(form.value) } : t));
    } else {
      setTransactions([{ id: Date.now(), ...form, value: parseFloat(form.value) }, ...transactions]);
    }
    setShowForm(false);
  };

  const totalReceitas = filtered.filter((t) => t.type === "receita").reduce((s, t) => s + t.value, 0);
  const totalDespesas = filtered.filter((t) => t.type === "despesa").reduce((s, t) => s + t.value, 0);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Lançamentos</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>Registre e gerencie suas movimentações financeiras</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90" style={{ backgroundColor: "var(--primary)" }}>
          <Plus size={16} /> Novo Lançamento
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl p-4 flex items-center gap-4" style={{ backgroundColor: "var(--income-bg)", border: "1px solid #BBF7D0" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "var(--income)" }}><ArrowUpRight size={16} color="white" /></div>
          <div>
            <p className="text-xs font-medium" style={{ color: "var(--income)" }}>Total de Receitas</p>
            <p className="text-lg font-bold" style={{ color: "#166534" }}>{fmt(totalReceitas)}</p>
          </div>
        </div>
        <div className="rounded-2xl p-4 flex items-center gap-4" style={{ backgroundColor: "var(--expense-bg)", border: "1px solid #FECACA" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "var(--expense)" }}><ArrowDownRight size={16} color="white" /></div>
          <div>
            <p className="text-xs font-medium" style={{ color: "var(--expense)" }}>Total de Despesas</p>
            <p className="text-lg font-bold" style={{ color: "#991B1B" }}>{fmt(totalDespesas)}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar lançamentos..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--card)", color: "var(--foreground)" }} />
        </div>
        <div className="flex gap-2 p-1 rounded-xl" style={{ backgroundColor: "var(--muted)" }}>
          {([["all", "Todos"], ["receita", "Receitas"], ["despesa", "Despesas"]] as const).map(([v, l]) => (
            <button key={v} onClick={() => setFilterType(v)}
              className="px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all"
              style={{ backgroundColor: filterType === v ? "white" : "transparent", color: filterType === v ? "var(--foreground)" : "var(--muted-foreground)", boxShadow: filterType === v ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "var(--background)" }}>
              {["Tipo", "Descrição", "Categoria", "Conta", "Data", "Valor", "Ações"].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={t.id} style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: t.type === "receita" ? "var(--income-bg)" : "var(--expense-bg)" }}>
                    {t.type === "receita" ? <ArrowUpRight size={14} style={{ color: "var(--income)" }} /> : <ArrowDownRight size={14} style={{ color: "var(--expense)" }} />}
                  </div>
                </td>
                <td className="px-5 py-3 text-sm font-medium" style={{ color: "var(--foreground)" }}>{t.description}</td>
                <td className="px-5 py-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: "var(--muted)", color: "var(--muted-foreground)" }}>{t.category}</span>
                </td>
                <td className="px-5 py-3 text-sm" style={{ color: "var(--muted-foreground)" }}>{t.account}</td>
                <td className="px-5 py-3 text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>
                  {new Date(t.date).toLocaleDateString("pt-BR")}
                </td>
                <td className="px-5 py-3">
                  <span className="text-sm font-semibold" style={{ color: t.type === "receita" ? "var(--income)" : "var(--expense)" }}>
                    {t.type === "receita" ? "+" : "-"}{fmt(t.value)}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(t)} className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer hover:bg-blue-50" style={{ color: "var(--primary)" }}><Pencil size={13} /></button>
                    <button onClick={() => setDeleteId(t.id)} className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer hover:bg-red-50" style={{ color: "var(--destructive)" }}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal title={editing ? "Editar Lançamento" : "Novo Lançamento"} onClose={() => setShowForm(false)}>
          <div className="space-y-4">
            <Field label="Tipo">
              <div className="flex gap-2 p-1 rounded-xl" style={{ backgroundColor: "var(--muted)" }}>
                {([["receita", "Receita"], ["despesa", "Despesa"]] as const).map(([v, l]) => (
                  <button key={v} type="button" onClick={() => setForm({ ...form, type: v })}
                    className="flex-1 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all"
                    style={{ backgroundColor: form.type === v ? "white" : "transparent", color: form.type === v ? (v === "receita" ? "var(--income)" : "var(--expense)") : "var(--muted-foreground)", boxShadow: form.type === v ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
                    {l}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Descrição">
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Ex: Mercado, Salário..." style={inputStyle} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Valor (R$)">
                <input type="number" step="0.01" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} placeholder="0,00" style={inputStyle} />
              </Field>
              <Field label="Data">
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={inputStyle} />
              </Field>
            </div>
            <Field label="Categoria">
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={inputStyle}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Conta">
              <select value={form.account} onChange={(e) => setForm({ ...form, account: e.target.value })} style={inputStyle}>
                {accounts.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </Field>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl border text-sm font-medium cursor-pointer" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>Cancelar</button>
              <button onClick={save} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ backgroundColor: form.type === "receita" ? "var(--income)" : "var(--primary)" }}>Salvar Lançamento</button>
            </div>
          </div>
        </Modal>
      )}

      {deleteId !== null && (
        <Modal title="Confirmar exclusão" onClose={() => setDeleteId(null)}>
          <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>Deseja excluir este lançamento?</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border text-sm font-medium cursor-pointer" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>Cancelar</button>
            <button onClick={() => { setTransactions(transactions.filter((t) => t.id !== deleteId)); setDeleteId(null); }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ backgroundColor: "var(--destructive)" }}>Excluir</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "10px 14px", borderRadius: 12, border: "1px solid var(--border)",
  backgroundColor: "var(--input-background)", color: "var(--foreground)", fontSize: 14, outline: "none",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>{label}</label>
      {children}
    </div>
  );
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.35)" }}>
      <div className="w-full max-w-md rounded-2xl p-6 shadow-xl" style={{ backgroundColor: "var(--card)" }}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>{title}</h3>
          <button onClick={onClose} className="cursor-pointer opacity-50 hover:opacity-100"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
