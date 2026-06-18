import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function AdminUsers() {
    const [query, setQuery] = useState("");
    const [users, setUsers] = useState([
      { id: "1", name: "Mila Carter", role: "member", suspended: false },
      { id: "2", name: "Jon Park", role: "moderator", suspended: false },
      { id: "3", name: "Riya Sen", role: "member", suspended: true },
    ]);
    const filtered = useMemo(() => users.filter((user) => user.name.toLowerCase().includes(query.toLowerCase())), [query, users]);
    const updateRole = (id: string, role: string) => {
      setUsers((current) => current.map((user) => (user.id === id ? { ...user, role } : user)));
    };
    const toggleSuspend = (id: string) => {
      setUsers((current) => current.map((user) => (user.id === id ? { ...user, suspended: !user.suspended } : user)));
    };
    const [selectedUser, setSelectedUser] = useState("mila");
    const [selectedRole, setSelectedRole] = useState("moderator");
    const [message, setMessage] = useState("");
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-foreground">User management</h1>
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search users" />
      <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>User</TableHead>
      <TableHead>Role</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((user) => (
      <TableRow key={user.id}>
      <TableCell>{user.name}</TableCell>
      <TableCell><Badge variant="secondary">{user.role}</Badge></TableCell>
      <TableCell>{user.suspended ? "Suspended" : "Active"}</TableCell>
      <TableCell className="text-right">
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
      <Button size="sm" variant="outline">Manage</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      <DropdownMenuItem onClick={() => updateRole(user.id, "admin")}>Make admin</DropdownMenuItem>
      <DropdownMenuItem onClick={() => updateRole(user.id, "member")}>Set member</DropdownMenuItem>
      <DropdownMenuItem onClick={() => toggleSuspend(user.id)}>
      {user.suspended ? "Unsuspend" : "Suspend"}
      </DropdownMenuItem>
      </DropdownMenuContent>
      </DropdownMenu>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </section>
  <section>
      <Card className="border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle>Role assignments</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <Select value={selectedUser} onValueChange={setSelectedUser}>
      <SelectTrigger><SelectValue placeholder="Select user" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="mila">Mila Carter</SelectItem>
      <SelectItem value="jon">Jon Park</SelectItem>
      <SelectItem value="riya">Riya Sen</SelectItem>
      </SelectContent>
      </Select>
      <Select value={selectedRole} onValueChange={setSelectedRole}>
      <SelectTrigger><SelectValue placeholder="Select role" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="member">Member</SelectItem>
      <SelectItem value="moderator">Moderator</SelectItem>
      <SelectItem value="admin">Admin</SelectItem>
      </SelectContent>
      </Select>
      <Button onClick={() => setMessage(`Assigned ${selectedRole} to ${selectedUser}`)}>Assign role</Button>
      {message && <p className="text-sm text-primary">{message}</p>}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}