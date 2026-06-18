import { Link, useLocation } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { House, SquarePen, User } from "lucide-react";

export default function MobileTabBar() {
  const location = useLocation();
  const activeTab = location.pathname.startsWith("/create")
    ? "create"
    : location.pathname.startsWith("/profile")
      ? "profile"
      : "home";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-card md:hidden">
      <Tabs value={activeTab} className="w-full">
        <TabsList className="grid h-14 w-full grid-cols-3 rounded-none bg-transparent">
          <TabsTrigger value="home" asChild>
            <Link to="/" className="flex items-center gap-2">
              <House className="h-4 w-4" /> Home
            </Link>
          </TabsTrigger>
          <TabsTrigger value="create" asChild>
            <Link to="/create" className="flex items-center gap-2">
              <SquarePen className="h-4 w-4" /> Create
            </Link>
          </TabsTrigger>
          <TabsTrigger value="profile" asChild>
            <Link to="/profile/me" className="flex items-center gap-2">
              <User className="h-4 w-4" /> Profile
            </Link>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}