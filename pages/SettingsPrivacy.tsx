import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";

import { useMemo, useState } from "react";

export default function SettingsPrivacy() {
    const [privateMode, setPrivateMode] = useState(false);
    const [messageScope, setMessageScope] = useState("followers");
    const [saved, setSaved] = useState(false);
    const [query, setQuery] = useState("");
    const [blocked, setBlocked] = useState([
      { id: "1", name: "Sam Dee", username: "samd" },
      { id: "2", name: "Ivy Cole", username: "ivyco" },
    ]);
    const filtered = useMemo(
      () => blocked.filter((user) => `${user.name} ${user.username}`.toLowerCase().includes(query.toLowerCase())),
      [blocked, query],
    );
    const unblock = (id: string) => {
      setBlocked((current) => current.filter((user) => user.id !== id));
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section>
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-4 p-6">
      <h1 className="text-xl font-semibold text-foreground">Privacy controls</h1>
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <Label htmlFor="private-mode">Private account</Label>
      <Switch id="private-mode" checked={privateMode} onCheckedChange={setPrivateMode} />
      </div>
      <div className="space-y-2">
      <Label>Who can message you</Label>
      <Select value={messageScope} onValueChange={setMessageScope}>
      <SelectTrigger>
      <SelectValue placeholder="Select visibility" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="everyone">Everyone</SelectItem>
      <SelectItem value="followers">Followers</SelectItem>
      <SelectItem value="nobody">Nobody</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <Button onClick={() => setSaved(true)}>Save privacy settings</Button>
      {saved && <p className="text-sm text-primary">Privacy settings updated.</p>}
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Blocked users</h2>
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search blocked users" />
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-3 p-4">
      {filtered.map((user) => (
      <div key={user.id} className="flex items-center justify-between rounded-lg border border-border p-3">
      <div className="flex items-center gap-3">
      <Avatar><AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback></Avatar>
      <div>
      <p className="text-sm font-medium text-foreground">{user.name}</p>
      <p className="text-xs text-muted-foreground">@{user.username}</p>
      </div>
      </div>
      <Button variant="outline" size="sm" onClick={() => unblock(user.id)}>Unblock</Button>
      </div>
      ))}
      {filtered.length === 0 && <p className="text-sm text-muted-foreground">No blocked users found.</p>}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}