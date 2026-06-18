import { Link, Outlet, useLocation } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Compass, House, Settings, SquarePen, User } from "lucide-react";
import AdminSidebar from "./AdminSidebar";
import AppHeader from "./AppHeader";
import Footer from "./Footer";
import MobileTabBar from "./MobileTabBar";

export default function Layout() {
  const projectName = "Social Web App";
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const quickNav = [
    { label: "Home", route: "/", icon: House },
    { label: "Create Post", route: "/create", icon: SquarePen },
    { label: "Profile", route: "/profile/me", icon: User },
    { label: "Settings", route: "/settings", icon: Settings },
    { label: "Explore", route: "/profile", icon: Compass },
  ];
  const currentTitle = quickNav.find((item) => location.pathname === item.route)?.label ?? "Feed";

  return (
    <div className="min-h-screen w-full min-w-0 bg-background text-foreground">
      <AppHeader />

      <div className="mx-auto grid w-full max-w-6xl min-w-0 grid-cols-1 gap-6 px-4 pb-24 pt-4 md:px-6 md:pb-6 lg:grid-cols-[240px_1fr]">
        {isAdminRoute ? (
          <AdminSidebar />
        ) : (
          <aside className="hidden rounded-xl border bg-card p-3 lg:block">
            <nav className="flex flex-col gap-2">
              {quickNav.map((item) => (
                <Button key={item.route} asChild variant={location.pathname === item.route ? "secondary" : "ghost"} className="justify-start">
                  <Link to={item.route} className="flex items-center gap-2">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                </Button>
              ))}
            </nav>
            <Separator className="my-3" />
            <Badge variant="outline" className="text-xs text-muted-foreground">
              {projectName}
            </Badge>
          </aside>
        )}

        <div className="w-full min-w-0 space-y-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>{isAdminRoute ? "Admin" : "Social"}</BreadcrumbPage>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{currentTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Outlet />
        </div>
      </div>

      <Footer />
      <MobileTabBar />
    </div>
  );
}