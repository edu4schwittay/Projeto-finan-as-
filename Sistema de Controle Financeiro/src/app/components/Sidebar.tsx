import {
  LayoutDashboard,
  Users,
  CreditCard,
  Tag,
  ArrowLeftRight,
  FileText,
  BarChart3,
  LogOut,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

type Screen =
  | "dashboard"
  | "users"
  | "accounts"
  | "categories"
  | "transactions"
  | "statement"
  | "reports";

interface SidebarProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
  userName: string;
  userRole: string;
}

const navItems = [
  { id: "dashboard" as Screen, label: "Dashboard", icon: LayoutDashboard },
  { id: "users" as Screen, label: "Usuários", icon: Users },
  { id: "accounts" as Screen, label: "Contas", icon: CreditCard },
  { id: "categories" as Screen, label: "Categorias", icon: Tag },
  { id: "transactions" as Screen, label: "Lançamentos", icon: ArrowLeftRight },
  { id: "statement" as Screen, label: "Extrato", icon: FileText },
  { id: "reports" as Screen, label: "Relatórios", icon: BarChart3 },
];

export function Sidebar({ activeScreen, onNavigate, onLogout, userName, userRole }: SidebarProps) {
  return (
    <aside className="w-64 min-h-screen flex flex-col" style={{ backgroundColor: "var(--sidebar)" }}>
      {/* Logo */}
      <div className="px-6 py-5 border-b" style={{ borderColor: "var(--sidebar-border)" }}>
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "var(--sidebar-primary)" }}
          >
            <TrendingUp size={18} color="#fff" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">FinanceControl</p>
            <p className="text-xs" style={{ color: "var(--sidebar-accent-foreground)" }}>
              Sistema Financeiro
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 cursor-pointer group"
              style={{
                backgroundColor: active ? "var(--sidebar-accent)" : "transparent",
                color: active ? "white" : "var(--sidebar-foreground)",
              }}
            >
              <Icon
                size={17}
                style={{ color: active ? "var(--sidebar-primary)" : "var(--sidebar-foreground)", opacity: active ? 1 : 0.7 }}
              />
              <span className="flex-1 text-left font-medium">{item.label}</span>
              {active && <ChevronRight size={14} style={{ color: "var(--sidebar-accent-foreground)" }} />}
            </button>
          );
        })}
      </nav>

      {/* User info */}
      <div className="px-3 py-4 border-t" style={{ borderColor: "var(--sidebar-border)" }}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg" style={{ backgroundColor: "var(--sidebar-accent)" }}>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
            style={{ backgroundColor: "var(--sidebar-primary)" }}
          >
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">{userName}</p>
            <p className="text-xs truncate" style={{ color: "var(--sidebar-accent-foreground)" }}>
              {userRole}
            </p>
          </div>
          <button
            onClick={onLogout}
            className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
            title="Sair"
          >
            <LogOut size={15} color="var(--sidebar-foreground)" />
          </button>
        </div>
      </div>
    </aside>
  );
}
