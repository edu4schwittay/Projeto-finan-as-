import { useState } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { Plus, Pencil, Trash2, X, TrendingUp, TrendingDown } from "lucide-react";

interface Category {
  id: number;
  name: string;
  type: "receita" | "despesa";
  color: string;
  count: number;
}

const initialCategories: Category[] = [
  { id: 1, name: "Salário", type: "receita", color: "#16A34A", count: 12 },
  { id: 2, name: "Renda Extra", type: "receita", color: "#0D9488", count: 8 },
  { id: 3, name: "Investimentos", type: "receita", color: "#2563EB", count: 4 },
  { id: 4, name: "Alimentação", type: "despesa", color: "#DC2626", count: 23 },
  { id: 5, name: "Transporte", type: "despesa", color: "#EA580C", count: 15 },
  { id: 6, name: "Moradia", type: "despesa", color: "#9333EA", count: 3 },
  { id: 7, name: "Saúde", type: "despesa", color: "#DB2777", count: 7 },
  { id: 8, name: "Entretenimento", type: "despesa", color: "#7C3AED", count: 9 },
  { id: 9, name: "Educação", type: "despesa", color: "#0369A1", count: 5 },
  { id: 10, name: "Vestuário", type: "despesa", color: "#B45309", count: 6 },
];

const colors = ["#16A34A", "#0D9488", "#2563EB", "#DC2626", "#EA580C", "#9333EA", "#DB2777", "#7C3AED", "#0369A1", "#B45309", "#F59E0B", "#64748B"];

export function Categories() {
  const [categories, setCategories] = useLocalStorageState<Category[]>("financecontrol:categories", initialCategories);
  const [filter, setFilter] = useState<"all" | "receita" | "despesa">("all");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", type: "despesa" as "receita" | "despesa", color: "#DC2626" });

  const filtered = categories.filter((c) => filter === "all" || c.type === filter);

  const openNew = () => {
    setEditing(null);
    setForm({ name: "", type: "despesa", color: "#DC2626" });
    setShowForm(true);
  };

  const openEdit = (c: Category) => {
    setEditing(c);
    setForm({ name: c.name, type: c.type, color: c.color });
    setShowForm(true);
  };

  const save = () => {
    if (!form.name) return;
    if (editing) {
      setCategories(categories.map((c) => c.id === editing.id ? { ...c, ...form } : c));
    } else {
      setCategories([...categories, { id: Date.now(), ...form, count: 0 }]);
    }
    setShowForm(false);
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Categorias</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>Organize seus lançamentos por categoria</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90" style={{ backgroundColor: "var(--primary)" }}>
          <Plus size={16} /> Nova Categoria
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 p-1 rounded-xl w-fit" style={{ backgroundColor: "var(--muted)" }}>
        {([["all", "Todas"], ["receita", "Receitas"], ["despesa", "Despesas"]] as const).map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)}
            className="px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all"
            style={{ backgroundColor: filter === v ? "white" : "transparent", color: filter === v ? "var(--foreground)" : "var(--muted-foreground)", boxShadow: filter === v ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
            {l}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl p-4 flex items-center gap-4" style={{ backgroundColor: "var(--income-bg)", border: "1px solid #BBF7D0" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#16A34A" }}>
            <TrendingUp size={18} color="white" />
          </div>
          <div>
            <p className="text-xs font-medium" style={{ color: "#16A34A" }}>Categorias de Receita</p>
            <p className="text-xl font-bold" style={{ color: "#166534" }}>{categories.filter((c) => c.type === "receita").length}</p>
          </div>
        </div>
        <div className="rounded-2xl p-4 flex items-center gap-4" style={{ backgroundColor: "var(--expense-bg)", border: "1px solid #FECACA" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#DC2626" }}>
            <TrendingDown size={18} color="white" />
          </div>
          <div>
            <p className="text-xs font-medium" style={{ color: "#DC2626" }}>Categorias de Despesa</p>
            <p className="text-xl font-bold" style={{ color: "#991B1B" }}>{categories.filter((c) => c.type === "despesa").length}</p>
          </div>
        </div>
      </div>

      {/* Categories table */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "var(--background)" }}>
              {["Categoria", "Tipo", "Lançamentos", "Ações"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id} style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: c.color + "20" }}>
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                    </div>
                    <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{c.name}</span>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: c.type === "receita" ? "var(--income-bg)" : "var(--expense-bg)", color: c.type === "receita" ? "var(--income)" : "var(--expense)" }}>
                    {c.type === "receita" ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {c.type === "receita" ? "Receita" : "Despesa"}
                  </span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>{c.count} lançamentos</span>
                </td>
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(c)} className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors" style={{ color: "var(--primary)" }}><Pencil size={14} /></button>
                    <button onClick={() => setDeleteId(c.id)} className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer hover:bg-red-50 transition-colors" style={{ color: "var(--destructive)" }}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <Modal title={editing ? "Editar Categoria" : "Nova Categoria"} onClose={() => setShowForm(false)}>
          <div className="space-y-4">
            <Field label="Nome da categoria">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex: Alimentação" style={inputStyle} />
            </Field>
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
            <Field label="Cor">
              <div className="flex flex-wrap gap-2">
                {colors.map((col) => (
                  <button key={col} type="button" onClick={() => setForm({ ...form, color: col })}
                    className="w-8 h-8 rounded-lg cursor-pointer transition-transform hover:scale-110"
                    style={{ backgroundColor: col, outline: form.color === col ? `3px solid ${col}` : "none", outlineOffset: 2 }} />
                ))}
              </div>
            </Field>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl border text-sm font-medium cursor-pointer" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>Cancelar</button>
              <button onClick={save} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ backgroundColor: "var(--primary)" }}>Salvar</button>
            </div>
          </div>
        </Modal>
      )}

      {deleteId !== null && (
        <Modal title="Confirmar exclusão" onClose={() => setDeleteId(null)}>
          <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>Deseja excluir esta categoria? Os lançamentos vinculados perderão a classificação.</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border text-sm font-medium cursor-pointer" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>Cancelar</button>
            <button onClick={() => { setCategories(categories.filter((c) => c.id !== deleteId)); setDeleteId(null); }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ backgroundColor: "var(--destructive)" }}>Excluir</button>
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
