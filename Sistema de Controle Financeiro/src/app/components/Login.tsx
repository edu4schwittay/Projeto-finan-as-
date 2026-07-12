import { useState } from "react";
import { TrendingUp, Eye, EyeOff, Lock, Mail, ShieldCheck, User } from "lucide-react";

interface LoginProps {
  onLogin: (name: string, role: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("admin@financecontrol.com");
  const [password, setPassword] = useState("123456");
  const [role, setRole] = useState<"Administrador" | "Cliente">("Administrador");
  const [showPassword, setShowPassword] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [error, setError] = useState("");

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regRole, setRegRole] = useState<"Administrador" | "Cliente">("Cliente");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }
    onLogin(email.split("@")[0], role);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      setError("Preencha todos os campos.");
      return;
    }
    onLogin(regName, regRole);
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "var(--background)" }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex w-1/2 flex-col justify-between p-12"
        style={{ backgroundColor: "var(--sidebar)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: "var(--sidebar-primary)" }}
          >
            <TrendingUp size={20} color="#fff" />
          </div>
          <span className="text-white text-lg font-semibold">FinanceControl</span>
        </div>

        <div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Controle suas<br />
            <span style={{ color: "#60A5FA" }}>finanças pessoais</span><br />
            com clareza.
          </h2>
          <p className="text-base" style={{ color: "var(--sidebar-foreground)", opacity: 0.75 }}>
            Gerencie receitas, despesas, contas e categorias em um único lugar.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { label: "Usuários ativos", value: "1.240" },
              { label: "Transações/mês", value: "48K" },
              { label: "Categorias", value: "32+" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl p-4" style={{ backgroundColor: "var(--sidebar-accent)" }}>
                <p className="text-xl font-bold text-white">{s.value}</p>
                <p className="text-xs mt-1" style={{ color: "var(--sidebar-accent-foreground)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs" style={{ color: "var(--sidebar-foreground)", opacity: 0.4 }}>
          © 2026 FinanceControl. Todos os direitos reservados.
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Logo mobile */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "var(--primary)" }}
            >
              <TrendingUp size={18} color="#fff" />
            </div>
            <span className="font-semibold text-lg" style={{ color: "var(--foreground)" }}>FinanceControl</span>
          </div>

          {!showRegister ? (
            <>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Entrar na sua conta</h1>
              <p className="text-sm mb-8" style={{ color: "var(--muted-foreground)" }}>
                Acesse o painel de controle financeiro
              </p>

              {/* Role selector */}
              <div className="flex gap-2 mb-6 p-1 rounded-xl" style={{ backgroundColor: "var(--muted)" }}>
                {(["Administrador", "Cliente"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer"
                    style={{
                      backgroundColor: role === r ? "white" : "transparent",
                      color: role === r ? "var(--primary)" : "var(--muted-foreground)",
                      boxShadow: role === r ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                    }}
                  >
                    {r === "Administrador" ? <ShieldCheck size={15} /> : <User size={15} />}
                    {r}
                  </button>
                ))}
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                    Email
                  </label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-all"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--input-background)",
                        color: "var(--foreground)",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                    Senha
                  </label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border text-sm outline-none transition-all"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--input-background)",
                        color: "var(--foreground)",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer opacity-60 hover:opacity-100"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-sm" style={{ color: "var(--destructive)" }}>{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer mt-2"
                  style={{ backgroundColor: "var(--primary)" }}
                >
                  Entrar
                </button>
              </form>

              <p className="text-center text-sm mt-6" style={{ color: "var(--muted-foreground)" }}>
                Não tem conta?{" "}
                <button
                  onClick={() => { setShowRegister(true); setError(""); }}
                  className="font-medium cursor-pointer hover:underline"
                  style={{ color: "var(--primary)" }}
                >
                  Cadastre-se
                </button>
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--foreground)" }}>Criar conta</h1>
              <p className="text-sm mb-8" style={{ color: "var(--muted-foreground)" }}>
                Preencha seus dados para começar
              </p>

              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Nome completo</label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="João da Silva"
                    className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--input-background)", color: "var(--foreground)" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Email</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="joao@email.com"
                    className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--input-background)", color: "var(--foreground)" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Senha</label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--input-background)", color: "var(--foreground)" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Perfil</label>
                  <div className="flex gap-2 p-1 rounded-xl" style={{ backgroundColor: "var(--muted)" }}>
                    {(["Administrador", "Cliente"] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRegRole(r)}
                        className="flex-1 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
                        style={{
                          backgroundColor: regRole === r ? "white" : "transparent",
                          color: regRole === r ? "var(--primary)" : "var(--muted-foreground)",
                          boxShadow: regRole === r ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                        }}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                {error && <p className="text-sm" style={{ color: "var(--destructive)" }}>{error}</p>}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: "var(--primary)" }}
                >
                  Criar conta
                </button>
              </form>

              <p className="text-center text-sm mt-6" style={{ color: "var(--muted-foreground)" }}>
                Já tem conta?{" "}
                <button
                  onClick={() => { setShowRegister(false); setError(""); }}
                  className="font-medium cursor-pointer hover:underline"
                  style={{ color: "var(--primary)" }}
                >
                  Entrar
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
