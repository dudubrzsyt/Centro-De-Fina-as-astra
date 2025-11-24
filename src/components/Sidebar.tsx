import { Home, FileText, Settings, CreditCard, Send } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Logo } from "@/components/Logo";

const menuItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Extrato", url: "/extrato", icon: FileText },
  { title: "PIX", url: "/pix", icon: Send },
  { title: "Reflexões", url: "/reflexoes", icon: CreditCard },
  { title: "Configurações", url: "/configuracoes", icon: Settings },
];

export const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card/50 backdrop-blur-xl">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-border px-6">
          <Logo size="md" showText />
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.url}
              to={item.url}
              end={item.url === "/"}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-sidebar-accent hover:text-foreground"
              activeClassName="bg-gradient-primary text-primary-foreground shadow-glow"
            >
              <item.icon className="h-5 w-5" />
              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>

        {/* User section */}
        <div className="border-t border-border p-4">
          <NavLink
            to="/login"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-sidebar-accent hover:text-foreground"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary">
              <span className="text-xs font-bold text-primary-foreground">U</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground">Usuário</span>
              <span className="text-xs text-muted-foreground">Ver perfil</span>
            </div>
          </NavLink>
        </div>
      </div>
    </aside>
  );
};
