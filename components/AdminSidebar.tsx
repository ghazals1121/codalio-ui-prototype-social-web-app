import { Link, useLocation } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { BarChart3, LayoutDashboard, ShieldAlert, Users } from "lucide-react";

export default function AdminSidebar() {
  const location = useLocation();
  const links = [
    { label: "Dashboard Home", route: "/admin", icon: LayoutDashboard },
    { label: "Content Moderation", route: "/admin/content", icon: ShieldAlert },
    { label: "User Management", route: "/admin/users", icon: Users },
    { label: "Analytics", route: "/admin/analytics", icon: BarChart3 },
  ];

  return (
    <aside className="hidden rounded-xl border border-border bg-card p-3 lg:block">
      <div className="mb-3">
        <p className="font-semibold text-foreground">Admin Panel</p>
        <Badge className="mt-2" variant="secondary">
          Moderation
        </Badge>
      </div>
      <Separator className="mb-3" />
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Button key={link.route} asChild variant={location.pathname === link.route ? "secondary" : "ghost"} className="justify-start">
            <Link to={link.route} className="flex items-center gap-2">
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          </Button>
        ))}
      </nav>
    </aside>
  );
}