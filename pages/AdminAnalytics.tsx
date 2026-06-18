import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { Download } from "lucide-react";
import { useState } from "react";

export default function AdminAnalytics() {
    const kpis = [
      { label: "DAU", value: "18.2K", change: "+4.1%" },
      { label: "Retention", value: "62%", change: "+1.2%" },
      { label: "Reports", value: "213", change: "-8%" },
      { label: "Avg session", value: "11m", change: "+0.6m" },
    ];
    const [metric, setMetric] = useState("likes");
    const [range, setRange] = useState("30d");
    const [exported, setExported] = useState(false);
    const bars = metric === "likes" ? [35, 50, 62, 58, 74, 66, 80] : [22, 38, 47, 40, 52, 49, 60];
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-foreground">Analytics</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
      <Card key={kpi.label} className="border-border bg-card shadow-sm">
      <CardHeader className="pb-2">
      <CardTitle className="text-sm text-muted-foreground">{kpi.label}</CardTitle>
      </CardHeader>
      <CardContent>
      <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
      <Badge variant="secondary" className="mt-2">{kpi.change}</Badge>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section>
      <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <CardTitle>Engagement trends</CardTitle>
      <div className="flex flex-wrap gap-2">
      <Tabs value={metric} onValueChange={setMetric}>
      <TabsList>
      <TabsTrigger value="likes">Likes</TabsTrigger>
      <TabsTrigger value="comments">Comments</TabsTrigger>
      </TabsList>
      </Tabs>
      <Select value={range} onValueChange={setRange}>
      <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="7d">Last 7 days</SelectItem>
      <SelectItem value="30d">Last 30 days</SelectItem>
      <SelectItem value="90d">Last 90 days</SelectItem>
      </SelectContent>
      </Select>
      <Button variant="outline" size="sm" onClick={() => setExported(true)}>
      <Download className="mr-2 h-4 w-4" /> Export
      </Button>
      </div>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="grid grid-cols-7 gap-2">
      {bars.map((bar, index) => (
      <div key={index} className="flex h-40 flex-col justify-end rounded bg-muted p-1">
      <div className="rounded bg-primary" style={{ height: `${bar}%` }} />
      </div>
      ))}
      </div>
      {exported && <p className="text-sm text-primary">Export started for {metric} ({range}).</p>}
      </CardContent>
      </Card>
      </section>
  <section>
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-3 p-4">
      <p className="text-sm text-foreground">New user growth is strongest on weekends, with creator content driving repeat sessions.</p>
      <Separator />
      <p className="text-sm text-muted-foreground">Recommendation: invest in onboarding prompts and Friday creator campaigns.</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}