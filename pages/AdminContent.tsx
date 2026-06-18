import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Separator } from "../components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useMemo, useState } from "react";

export default function AdminContent() {
    const [status, setStatus] = useState("all");
    const [query, setQuery] = useState("");
    const [rows, setRows] = useState([
      { id: "1", post: "#552", reason: "Spam", status: "pending" },
      { id: "2", post: "#553", reason: "Harassment", status: "pending" },
      { id: "3", post: "#554", reason: "Copyright", status: "resolved" },
    ]);
    const filtered = useMemo(
      () => rows.filter((row) => (status === "all" || row.status === status) && row.post.toLowerCase().includes(query.toLowerCase())),
      [query, rows, status],
    );
    const update = (id: string, next: string) => {
      setRows((current) => current.map((row) => (row.id === id ? { ...row, status: next } : row)));
    };
    const remove = (id: string) => {
      setRows((current) => current.filter((row) => row.id !== id));
    };
    const [viewed, setViewed] = useState(0);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-foreground">Moderate flagged content</h1>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <Tabs value={status} onValueChange={setStatus}>
      <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="pending">Pending</TabsTrigger>
      <TabsTrigger value="resolved">Resolved</TabsTrigger>
      </TabsList>
      </Tabs>
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter by post id" className="md:max-w-xs" />
      </div>
      <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Post</TableHead>
      <TableHead>Reason</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.post}</TableCell>
      <TableCell>{item.reason}</TableCell>
      <TableCell><Badge variant="secondary">{item.status}</Badge></TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Button size="sm" variant="outline" onClick={() => update(item.id, "resolved")}>Resolve</Button>
      <Button size="sm" variant="destructive" onClick={() => remove(item.id)}>Remove</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </section>
  <section>
      <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Flagged post details</CardTitle>
      <Button variant="outline" size="sm" onClick={() => setViewed((count) => count + 1)}>View details</Button>
      </CardHeader>
      <CardContent className="space-y-3">
      <p className="text-sm text-foreground">"This post violates our community standards..."</p>
      <Separator />
      <p className="text-xs text-muted-foreground">Reported by 12 members • views in this session: {viewed}</p>
      </CardContent>
      </Card>
      </section>
      );
          )
      </div>
    </div>
  );
}