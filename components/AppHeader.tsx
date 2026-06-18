import { useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "./ui/navigation-menu";
import { Link, useLocation } from "react-router-dom";
import { Bell, House, MessageCircle, Search } from "lucide-react";

export default function AppHeader() {
  const [query, setQuery] = useState("");
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl min-w-0 items-center gap-3 px-4 md:px-6">
        <Link to="/" className="font-semibold text-foreground">
          Social Web App
        </Link>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <Button asChild variant={location.pathname === "/" ? "secondary" : "ghost"} size="sm">
                <Link to="/" className="flex items-center gap-2">
                  <House className="h-4 w-4" />
                  Home
                </Link>
              </Button>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="relative ml-auto hidden w-full max-w-sm md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search posts, people, or topics"
            className="pl-9"
            aria-label="Search"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Button variant="ghost" size="icon" aria-label="Open notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <Badge variant="secondary" className="hidden sm:inline-flex">
            3 new
          </Badge>
          <Button variant="ghost" size="icon" aria-label="Open messages">
            <MessageCircle className="h-4 w-4" />
          </Button>
          <Avatar className="h-8 w-8">
            <AvatarFallback>SW</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}