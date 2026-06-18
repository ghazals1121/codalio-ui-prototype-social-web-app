import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminHome() {
    const stats = [
      { label: "Open reports", value: "84", delta: "+12 today" },
      { label: "Active users", value: "12.4K", delta: "+3.2%" },
      { label: "Posts reviewed", value: "1,392", delta: "+98" },
      { label: "Resolved cases", value: "76", delta: "91% rate" },
    ];
    const [queue, setQueue] = useState([
      { id: "r1", content: "Post #442", reason: "Harassment", status: "Pending" },
      { id: "r2", content: "Comment #883", reason: "Spam", status: "Pending" },
      { id: "r3", content: "Post #901", reason: "Misinformation", status: "Pending" },
    ]);
    const resolve = (id: string, status: string) => {
      setQueue((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
    };
    const links = [
      { label: "Content Moderation", route: "/admin/content" },
      { label: "User Management", route: "/admin/users" },
      { label: "Analytics", route: "/admin/analytics" },
    ];
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-foreground">Admin dashboard</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
      {stats.map((stat) => (
      <Card key={stat.label} className="border-border bg-card shadow-sm">
      <CardHeader className="pb-2">
      <CardTitle className="text-sm text-muted-foreground">{stat.label}</CardTitle>
      </CardHeader>
      <CardContent>
      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
      <Badge variant="secondary" className="mt-2">{stat.delta}</Badge>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section>
      <Card className="border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle>Moderation queue</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Content</TableHead>
      <TableHead>Reason</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {queue.map((item) => (
      <TableRow key={item.id}>
      <TableCell>{item.content}</TableCell>
      <TableCell>{item.reason}</TableCell>
      <TableCell><Badge variant="secondary">{item.status}</Badge></TableCell>
      <TableCell className="text-right">
      <div className="flex justify-end gap-2">
      <Button size="sm" variant="outline" onClick={() => resolve(item.id, "Approved")}>Approve</Button>
      <Button size="sm" variant="destructive" onClick={() => resolve(item.id, "Rejected")}>Reject</Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {links.map((link) => (
      <Card key={link.route} className="border-border bg-card shadow-sm">
      <CardContent className="space-y-3 p-4">
      <p className="font-medium text-foreground">{link.label}</p>
      <Button asChild variant="outline" className="w-full">
      <Link to={link.route}>Open</Link>
      </Button>
      </CardContent>
      </Card>
      ))}
      </section>
      </div>
    </div>
  );
}