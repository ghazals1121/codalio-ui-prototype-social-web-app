import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import PostCard from "../components/PostCard";

import { useState } from "react";
import { useParams } from "react-router-dom";

export default function ProfileUser() {
    const params = useParams();
    const username = params.username ?? "user";
    const initials = username.slice(0, 2).toUpperCase();
    const [following, setFollowing] = useState(false);
    const [tab, setTab] = useState("posts");
    const [posts] = useState([
      { id: "1", authorName: "Taylor V", handle: "@taylorv", content: "New short-form series launches tomorrow.", likes: 58 },
      { id: "2", authorName: "Taylor V", handle: "@taylorv", content: "Thanks for all the feedback on the latest update.", likes: 34 },
    ]);
    const [connections] = useState([
      { id: "c1", name: "Mina Park" },
      { id: "c2", name: "David Ross" },
      { id: "c3", name: "Huda Khan" },
    ]);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section>
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-4 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
      <Avatar className="h-16 w-16"><AvatarFallback>{initials}</AvatarFallback></Avatar>
      <div>
      <h1 className="text-2xl font-semibold text-foreground">@{username}</h1>
      <p className="text-sm text-muted-foreground">Creator • Storyteller • Community builder</p>
      </div>
      </div>
      <div className="flex gap-2">
      <Button variant={following ? "secondary" : "default"} onClick={() => setFollowing((current) => !current)}>
      {following ? "Following" : "Follow"}
      </Button>
      <Button variant="outline">Message</Button>
      </div>
      </div>
      <div className="flex gap-2">
      <Badge variant="secondary">4.2K Followers</Badge>
      <Badge variant="secondary">204 Following</Badge>
      </div>
      <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
      <TabsTrigger value="posts">Posts</TabsTrigger>
      <TabsTrigger value="about">About</TabsTrigger>
      <TabsTrigger value="network">Network</TabsTrigger>
      </TabsList>
      </Tabs>
      </CardContent>
      </Card>
      </section>
      );
          )
  <section className="space-y-4">
      <Card className="border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle>Latest posts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      {posts.map((post) => (
      <PostCard key={post.id} authorName={post.authorName} handle={post.handle} content={post.content} initialLikes={post.likes} />
      ))}
      </CardContent>
      </Card>

      <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Mutual connections</CardTitle>
      <Button variant="ghost" size="sm">View all</Button>
      </CardHeader>
      <CardContent className="space-y-3">
      {connections.map((connection, index) => (
      <div key={connection.id}>
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Avatar><AvatarFallback>{connection.name.slice(0, 2)}</AvatarFallback></Avatar>
      <p className="text-sm text-foreground">{connection.name}</p>
      </div>
      <Button variant="outline" size="sm">Follow</Button>
      </div>
      {index < connections.length - 1 && <Separator className="mt-3" />}
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}