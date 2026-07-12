import { useState } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import { Plus, Pencil, Trash2, ShieldCheck, User, Search, X, Check } from "lucide-react";

interface UserRecord {
  id: number;
  name: string;
  email: string;
  role: "Administrador" | "Cliente";
  createdAt: string;
  active: boolean;
}

const initial: UserRecord[] = [
  { id: 1, name: "Carlos Mendes", email: "carlos@financecontrol.com", role: "Administrador", createdAt: "10/01/2026", active: true },
  { id: 2, name: "Ana Paula Souza", email: "ana@financecontrol.com", role: "Cliente", createdAt: "15/02/2026", active: true },
  { id: 3, name: "Roberto Lima", email: "roberto@financecontrol.com", role: "Cliente", createdAt: "20/03/2026", active: true },
  { id: 4, name: "Fernanda Costa", email: "fernanda@financecontrol.com", role: "Administrador", createdAt: "05/04/2026", active: false },
];

export function Users() {
  const [users, setUsers] = useLocalStorageState<UserRecord[]>("financecontrol:users", initial);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<UserRecord | null>(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Cliente" as "Administrador" | "Cliente" });
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const openNew = () => {
    setEditing(null);
    setForm({ name: "", email: "", password: "", role: "Cliente" });
    setShowForm(true);
  };

  const openEdit = (u: UserRecord) => {
    setEditing(u);
    setForm({ name: u.name, email: u.email, password: "", role: u.role });
    setShowForm(true);
  };

  const save = () => {
    if (!form.name || !form.email) return;
    if (editing) {
      setUsers(users.map((u) => u.id === editing.id ? { ...u, name: form.name, email: form.email, role: form.role } : u));
    } else {
      setUsers([...users, {
        id: Date.now(), name: form.name, email: form.email, role: form.role,
        createdAt: new Date().toLocaleDateString("pt-BR"), active: true,
      }]);
    }
    setShowForm(false);
  };

  const remove = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
    setDeleteId(null);
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>Usuários</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
            Gerencie os usuários do sistema
          </p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <Plus size={16} /> Novo Usuário
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome ou email..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--card)", color: "var(--foreground)" }}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ backgroundColor: "var(--background)" }}>
              {["Usuário", "Email", "Perfil", "Cadastrado em", "Status", "Ações"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted-foreground)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((u, i) => (
              <tr key={u.id} style={{ borderTop: i > 0 ? "1px solid var(--border)" : undefined }} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                      style={{ backgroundColor: "var(--primary)" }}
                    >
                      {u.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{u.name}</span>
                  </div>
                </td>
                <td className="px-6 py-3.5 text-sm" style={{ color: "var(--muted-foreground)" }}>{u.email}</td>
                <td className="px-6 py-3.5">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: u.role === "Administrador" ? "#EFF6FF" : "var(--muted)",
                      color: u.role === "Administrador" ? "var(--primary)" : "var(--muted-foreground)",
                    }}
                  >
                    {u.role === "Administrador" ? <ShieldCheck size={12} /> : <User size={12} />}
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-3.5 text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>{u.createdAt}</td>
                <td className="px-6 py-3.5">
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: u.active ? "var(--income-bg)" : "var(--expense-bg)",
                      color: u.active ? "var(--income)" : "var(--expense)",
                    }}
                  >
                    {u.active ? <Check size={11} /> : <X size={11} />}
                    {u.active ? "Ativo" : "Inativo"}
                  </span>
                </td>
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(u)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors hover:bg-blue-50"
                      style={{ color: "var(--primary)" }}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteId(u.id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors hover:bg-red-50"
                      style={{ color: "var(--destructive)" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Form Modal */}
      {showForm && (
        <Modal title={editing ? "Editar Usuário" : "Novo Usuário"} onClose={() => setShowForm(false)}>
          <div className="space-y-4">
            <Field label="Nome completo">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nome do usuário" className="input-base" style={inputStyle} />
            </Field>
            <Field label="Email">
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@exemplo.com" className="input-base" style={inputStyle} />
            </Field>
            <Field label="Senha">
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" className="input-base" style={inputStyle} />
            </Field>
            <Field label="Perfil">
              <div className="flex gap-2 p-1 rounded-xl" style={{ backgroundColor: "var(--muted)" }}>
                {(["Administrador", "Cliente"] as const).map((r) => (
                  <button key={r} type="button" onClick={() => setForm({ ...form, role: r })}
                    className="flex-1 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all"
                    style={{ backgroundColor: form.role === r ? "white" : "transparent", color: form.role === r ? "var(--primary)" : "var(--muted-foreground)", boxShadow: form.role === r ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
                    {r}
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

      {/* Delete confirm */}
      {deleteId !== null && (
        <Modal title="Confirmar exclusão" onClose={() => setDeleteId(null)}>
          <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
            Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.
          </p>
          <div className="flex gap-3">
            <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border text-sm font-medium cursor-pointer" style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}>Cancelar</button>
            <button onClick={() => remove(deleteId)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer" style={{ backgroundColor: "var(--destructive)" }}>Excluir</button>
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
