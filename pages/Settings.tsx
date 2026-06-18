import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Settings() {
    const links = [
      { label: "Account", route: "/settings/account" },
      { label: "Privacy", route: "/settings/privacy" },
      { label: "Notifications", route: "/settings/notifications" },
    ];
    const [items, setItems] = useState([
      { key: "private", label: "Private profile", description: "Only approved followers can view your posts", enabled: false },
      { key: "digest", label: "Weekly digest", description: "Receive a summary of account activity", enabled: true },
      { key: "mentions", label: "Mention alerts", description: "Get pinged when someone mentions you", enabled: true },
      { key: "ads", label: "Personalized ads", description: "Use activity signals for better recommendations", enabled: false },
    ]);
    const onToggle = (key: string) => {
      setItems((current) => current.map((item) => (item.key === key ? { ...item, enabled: !item.enabled } : item)));
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-foreground">Settings hub</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {links.map((link) => (
      <Card key={link.route} className="border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle className="text-base">{link.label}</CardTitle>
      <CardDescription>Manage your {link.label.toLowerCase()} preferences.</CardDescription>
      </CardHeader>
      <CardContent>
      <Button asChild className="w-full justify-between" variant="outline">
      <Link to={link.route}>
      Open <ChevronRight className="h-4 w-4" />
      </Link>
      </Button>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Quick preferences</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {items.map((item) => (
      <Card key={item.key} className="border-border bg-card shadow-sm">
      <CardContent className="flex items-center justify-between p-4">
      <div>
      <Label htmlFor={item.key} className="text-sm font-medium text-foreground">{item.label}</Label>
      <p className="text-xs text-muted-foreground">{item.description}</p>
      </div>
      <Switch id={item.key} checked={item.enabled} onCheckedChange={() => onToggle(item.key)} />
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}