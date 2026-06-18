import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

import { CheckCheck } from "lucide-react";
import { useState } from "react";

export default function SettingsNotifications() {
    const [saved, setSaved] = useState(false);
    const [preferences, setPreferences] = useState([
      { key: "likes", label: "Likes", enabled: true },
      { key: "comments", label: "Comments", enabled: true },
      { key: "follows", label: "New followers", enabled: true },
      { key: "mentions", label: "Mentions", enabled: false },
    ]);
    const toggle = (key: string) => {
      setPreferences((current) => current.map((item) => (item.key === key ? { ...item, enabled: !item.enabled } : item)));
    };
    const [notifications, setNotifications] = useState([
      { id: "1", title: "Mila liked your post", time: "2m ago", read: false },
      { id: "2", title: "Jon commented on your update", time: "15m ago", read: false },
      { id: "3", title: "Weekly digest is ready", time: "1d ago", read: true },
    ]);
    const markRead = (id: string) => {
      setNotifications((current) => current.map((item) => (item.id === id ? { ...item, read: true } : item)));
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section>
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-4 p-6">
      <h1 className="text-xl font-semibold text-foreground">Notification preferences</h1>
      {preferences.map((item) => (
      <div key={item.key} className="flex items-center justify-between rounded-lg border border-border p-3">
      <Label htmlFor={item.key}>{item.label}</Label>
      <Switch id={item.key} checked={item.enabled} onCheckedChange={() => toggle(item.key)} />
      </div>
      ))}
      <Button onClick={() => setSaved(true)}>Save changes</Button>
      {saved && <p className="text-sm text-primary">Notification preferences saved.</p>}
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-3 p-4">
      {notifications.map((item) => (
      <div key={item.id} className="flex items-center justify-between rounded-lg border border-border p-3">
      <div>
      <p className="text-sm font-medium text-foreground">{item.title}</p>
      <p className="text-xs text-muted-foreground">{item.time}</p>
      </div>
      <div className="flex items-center gap-2">
      {!item.read && <Badge variant="secondary">New</Badge>}
      <Button size="sm" variant="outline" onClick={() => markRead(item.id)}>
      <CheckCheck className="mr-2 h-4 w-4" /> Mark read
      </Button>
      </div>
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}