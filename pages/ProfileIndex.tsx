import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function ProfileIndex() {
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState("Suggested");
    const profiles = [
      { id: "1", name: "Mila Carter", handle: "@milac", group: "Design", segment: "Suggested" },
      { id: "2", name: "Jon Park", handle: "@jonp", group: "Tech", segment: "Trending" },
      { id: "3", name: "Ari Nunez", handle: "@arin", group: "Local", segment: "Nearby" },
    ];
    const filtered = useMemo(
      () => profiles.filter((profile) => profile.segment === tab && `${profile.name} ${profile.handle}`.toLowerCase().includes(query.toLowerCase())),
      [profiles, query, tab],
    );
    const [suggestions, setSuggestions] = useState([
      { id: "1", name: "Lena Shaw", username: "lena", topic: "Photography", following: false },
      { id: "2", name: "Chris Bloom", username: "cbloom", topic: "Startups", following: false },
      { id: "3", name: "Riya Sen", username: "riyasen", topic: "Travel", following: true },
      { id: "4", name: "Noah Price", username: "nprice", topic: "Fitness", following: false },
    ]);
    const toggleFollow = (id: string) => {
      setSuggestions((current) =>
        current.map((profile) => (profile.id === id ? { ...profile, following: !profile.following } : profile)),
      );
    };
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <div className="relative w-full md:max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      className="pl-9"
      placeholder="Search people"
      />
      </div>
      <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
      <TabsTrigger value="Suggested">Suggested</TabsTrigger>
      <TabsTrigger value="Trending">Trending</TabsTrigger>
      <TabsTrigger value="Nearby">Nearby</TabsTrigger>
      </TabsList>
      </Tabs>
      </div>

      <div className="grid grid-cols-1 gap-3">
      {filtered.map((profile) => (
      <Card key={profile.id} className="border-border bg-card shadow-sm">
      <CardContent className="flex items-center justify-between p-4">
      <div className="flex items-center gap-3">
      <Avatar><AvatarFallback>{profile.name.slice(0, 2)}</AvatarFallback></Avatar>
      <div>
      <p className="font-medium text-foreground">{profile.name}</p>
      <p className="text-sm text-muted-foreground">{profile.handle}</p>
      </div>
      </div>
      <Badge variant="secondary">{profile.group}</Badge>
      </CardContent>
      </Card>
      ))}
      {filtered.length === 0 && <p className="text-sm text-muted-foreground">No profiles match your search.</p>}
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Suggested to follow</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {suggestions.map((profile) => (
      <Card key={profile.id} className="border-border bg-card shadow-sm">
      <CardContent className="space-y-3 p-4">
      <div className="flex items-center gap-3">
      <Avatar><AvatarFallback>{profile.name.slice(0, 2)}</AvatarFallback></Avatar>
      <div>
      <p className="font-medium text-foreground">{profile.name}</p>
      <p className="text-sm text-muted-foreground">@{profile.username}</p>
      </div>
      </div>
      <div className="flex items-center justify-between">
      <Badge variant="outline">{profile.topic}</Badge>
      <div className="flex gap-2">
      <Button size="sm" variant={profile.following ? "secondary" : "default"} onClick={() => toggleFollow(profile.id)}>
      {profile.following ? "Following" : "Follow"}
      </Button>
      <Button size="sm" variant="outline" asChild>
      <Link to={`/profile/${profile.username}`}>View</Link>
      </Button>
      </div>
      </div>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}