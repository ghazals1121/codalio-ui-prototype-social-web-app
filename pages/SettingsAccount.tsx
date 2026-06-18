import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

import { useState } from "react";

export default function SettingsAccount() {
    const [saved, setSaved] = useState(false);
    const [form, setForm] = useState({ name: "Jordan Lee", email: "jordan@social.app" });
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [updated, setUpdated] = useState(false);
    const onUpdate = () => {
      setUpdated(true);
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section>
      <Card className="border-border bg-card shadow-sm">
      <CardHeader>
      <h1 className="text-xl font-semibold text-foreground">Account details</h1>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex items-center gap-3">
      <Avatar className="h-12 w-12"><AvatarFallback>JL</AvatarFallback></Avatar>
      <Button variant="outline" size="sm">Change avatar</Button>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      <div className="space-y-2">
      <Label htmlFor="name">Display name</Label>
      <Input id="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      </div>
      </div>
      <Button onClick={() => setSaved(true)}>Save account details</Button>
      {saved && <p className="text-sm text-primary">Account details saved.</p>}
      </CardContent>
      </Card>
      </section>
  <section>
      <Card className="border-border bg-card shadow-sm">
      <CardHeader>
      <h2 className="text-lg font-semibold text-foreground">Password</h2>
      </CardHeader>
      <CardContent className="space-y-3">
      <Input
      type="password"
      value={currentPassword}
      onChange={(event) => setCurrentPassword(event.target.value)}
      placeholder="Current password"
      />
      <Input
      type="password"
      value={newPassword}
      onChange={(event) => setNewPassword(event.target.value)}
      placeholder="New password"
      />
      <Button onClick={onUpdate} disabled={!currentPassword || !newPassword}>Update password</Button>
      {updated && <p className="text-sm text-primary">Password updated for demo.</p>}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}