import { removeLocalStorageItem, useLocalStorageState } from "./hooks/useLocalStorageState";
import { Login } from "./components/Login";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { Users } from "./components/Users";
import { Accounts } from "./components/Accounts";
import { Categories } from "./components/Categories";
import { Transactions } from "./components/Transactions";
import { Statement } from "./components/Statement";
import { Reports } from "./components/Reports";

type Screen = "dashboard" | "users" | "accounts" | "categories" | "transactions" | "statement" | "reports";

export default function App() {
  const [loggedIn, setLoggedIn] = useLocalStorageState("financecontrol:loggedIn", false);
  const [userName, setUserName] = useLocalStorageState("financecontrol:userName", "");
  const [userRole, setUserRole] = useLocalStorageState("financecontrol:userRole", "");
  const [screen, setScreen] = useLocalStorageState<Screen>("financecontrol:screen", "dashboard");

  const handleLogin = (name: string, role: string) => {
    setUserName(name);
    setUserRole(role);
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUserName("");
    setUserRole("");
    setScreen("dashboard");
    removeLocalStorageItem("financecontrol:loggedIn");
    removeLocalStorageItem("financecontrol:userName");
    removeLocalStorageItem("financecontrol:userRole");
    removeLocalStorageItem("financecontrol:screen");
  };

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <Sidebar
        activeScreen={screen}
        onNavigate={setScreen}
        onLogout={handleLogout}
        userName={userName}
        userRole={userRole}
      />
      <main className="flex-1 min-h-screen overflow-y-auto" style={{ backgroundColor: "var(--background)" }}>
        {screen === "dashboard" && <Dashboard />}
        {screen === "users" && <Users />}
        {screen === "accounts" && <Accounts />}
        {screen === "categories" && <Categories />}
        {screen === "transactions" && <Transactions />}
        {screen === "statement" && <Statement />}
        {screen === "reports" && <Reports />}
      </main>
    </div>
  );
}
