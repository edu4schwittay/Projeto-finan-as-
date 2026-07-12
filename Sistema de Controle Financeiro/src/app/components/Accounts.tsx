import { useState } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { Plus, Pencil, Trash2, X, Landmark, Wallet, CreditCard, PiggyBank } from "lucide-react";

interface Account {
  id: number;
  name: string;
  type: string;
  balance: number;
  color: string;
  icon: string;
}

const iconMap: Record<string, React.ReactNode> = {
  bank: <Landmark size={18} />,
  wallet: <Wallet size={18} />,
  card: <CreditCard size={18} />,
  savings: <PiggyBank size={18} />,
};

const initialAccounts: Account[] = [
  { id: 1, name: "Banco do Brasil", type: "Conta Corrente", balance: 8450.75, color: "#1D4ED8", icon: "bank" },
  { id: 2, name: "Nubank", type: "Conta Digital", balance: 3200.0, color: "#8B5CF6", icon: "card" },
  { id: 3, name: "Carteira", type: "Dinheiro", balance: 350.0, color: "#16A34A", icon: "wallet" },
  { id: 4, name: "Poupança CEF", type: "Poupança", balance: 12500.0, color: "#F59E0B", icon: "savings" },
];

const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function Accounts() {
  const [accounts, setAccounts] = useLocalStorageState<Account[]>("financecontrol:accounts", initialAccounts);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Account | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", type: "Conta Corrente", balance: "", color: "#1D4ED8", icon: "bank" });

  const total = accounts.reduce((sum, a) => sum + a.balance, 0);

  const openNew = () => {
    setEditing(null);
    setForm({ name: "", type: "Conta Corrente", balance: "", color: "#1D4ED8", icon: "bank" });
    setShowForm(true);
  };

  const openEdit = (a: Account) => {
    setEditing(a);
    setForm({ name: a.name, type: a.type, balance: String(a.balance), color: a.color, icon: a.icon });
    setShowForm(true);
  };

  const save = () => {
    if (!form.name || !form.balance) return;
    if (editing) {
      setAccounts(accounts.map((a) => a.id === editing.id ? { ...a, ...form, balance: parseFloat(form.balance) } : a));
    } else {
      setAccounts([...accounts, { id: Date.now(), name: form.name, type: form.type, balance: parseFloat(form.balance), color: form.color, icon: form.icon }]);
    }
    setShowForm(false);
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Contas</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>Gerencie suas contas bancárias e carteiras</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90" style={{ backgroundColor: "var(--primary)" }}>
          <Plus size={16} /> Nova Conta
        </button>
      </div>

      {/* Total card */}
      <div className="rounded-2xl p-5 flex items-center justify-between" style={{ backgroundColor: "var(--sidebar)", color: "white" }}>
        <div>
          <p className="text-sm opacity-70">Saldo total em todas as contas</p>
          <p className="text-3xl font-bold mt-1">{fmt(total)}</p>
        </div>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center opacity-20" style={{ backgroundColor: "white" }}>
          <Landmark size={28} color="var(--sidebar)" />
        </div>
      </div>

      {/* Accounts grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {accounts.map((a) => (
          <div key={a.id} className="rounded-2xl p-5 flex flex-col gap-3" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: a.color }}>
                {iconMap[a.icon]}
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(a)} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer hover:bg-blue-50 transition-colors" style={{ color: "var(--primary)" }}><Pencil size={13} /></button>
                <button onClick={() => setDeleteId(a.id)} className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer hover:bg-red-50 transition-colors" style={{ color: "var(--destructive)" }}><Trash2 size={13} /></button>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{a.name}</p>
              <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>{a.type}</p>
            </div>
            <p className="text-xl font-bold" style={{ color: "var(--foreground)" }}>{fmt(a.balance)}</p>
            <div className="h-1 rounded-full" style={{ backgroundColor: "var(--muted)" }}>
              <div className="h-1 rounded-full" style={{ width: `${Math.min((a.balance / total) * 100, 100)}%`, backgroundColor: a.color }} />
            </div>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {((a.balance / total) * 100).toFixed(1)}% do total
            </p>
          </div>
        ))}
      </div>

      {/* Form modal */}
      {showForm && (
        <Modal title={editing ? "Editar Conta" : "Nova Conta"} onClose={() => setShowForm(false)}>
          <div className="space-y-4">
            <Field label="Nome da conta">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex: Banco do Brasil" style={inputStyle} />
            </Field>
            <Field label="Tipo">
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} style={inputStyle}>
                {["Conta Corrente", "Conta Digital", "Poupança", "Dinheiro", "Investimento"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Saldo inicial (R$)">
              <input type="number" step="0.01" value={form.balance} onChange={(e) => setForm({ ...form, balance: e.target.value })} placeholder="0,00" style={inputStyle} />
            </Field>
            <Field label="Ícone">
              <div className="flex gap-2">
                {Object.keys(iconMap).map((k) => (
                  <button key={k} type="button" onClick={() => setForm({ ...form, icon: k })}
                    className="w-10 h-10 rounded-xl flex items-center justify-center border-2 cursor-pointer transition-all"
                    style={{ borderColor: form.icon === k ? "var(--primary)" : "var(--border)", color: form.icon === k ? "var(--primary)" : "var(--muted-foreground)", backgroundColor: form.icon === k ? "#EFF6FF" : "transparent" }}>
                    {iconMap[k]}
                  </button>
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
          <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>Deseja excluir esta conta? Todos os lançamentos vinculados serão afetados.</p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border text-sm font-medium cursor-pointer" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>Cancelar</button>
            <button onClick={() => { setAccounts(accounts.filter((a) => a.id !== deleteId)); setDeleteId(null); }} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ backgroundColor: "var(--destructive)" }}>Excluir</button>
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
