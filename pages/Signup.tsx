import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
    const [accepted, setAccepted] = useState(false);
    const [status, setStatus] = useState("");
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const topics = ["Tech", "Design", "Fitness", "Travel", "Gaming"];
    const [selected, setSelected] = useState<string[]>(["Tech"]);
    const toggleTopic = (topic: string) => {
      setSelected((current) => (current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic]));
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-4 py-4">
          <section className="mx-auto w-full max-w-md">
      <Card className="border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle>Create account</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Label htmlFor="name">Name</Label>
      <Input id="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      </div>
      <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
      </div>
      <div className="flex items-center gap-2">
      <Checkbox id="terms" checked={accepted} onCheckedChange={(checked) => setAccepted(checked === true)} />
      <Label htmlFor="terms">I agree to the terms</Label>
      </div>
      <Button className="w-full" onClick={() => setStatus("Account created (demo)")} disabled={!accepted || !form.email || !form.password}>
      Sign up
      </Button>
      {status && <p className="text-center text-sm text-primary">{status}</p>}
      <p className="text-center text-sm text-muted-foreground">Already have an account? <Link to="/login" className="text-primary underline">Log in</Link></p>
      </CardContent>
      </Card>
      </section>
  <section className="mx-auto w-full max-w-md">
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-4 p-4">
      <p className="text-sm font-medium text-foreground">Pick a few interests</p>
      <div className="flex flex-wrap gap-2">
      {topics.map((topic) => (
      <Button
      key={topic}
      type="button"
      size="sm"
      variant={selected.includes(topic) ? "default" : "outline"}
      onClick={() => toggleTopic(topic)}
      >
      {topic}
      </Button>
      ))}
      </div>
      <Badge variant="secondary">{selected.length} selected</Badge>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}