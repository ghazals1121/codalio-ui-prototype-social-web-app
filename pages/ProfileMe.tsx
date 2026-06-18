import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import PostCard from "../components/PostCard";

import { Edit3 } from "lucide-react";
import { useState } from "react";

export default function ProfileMe() {
    const [tab, setTab] = useState("posts");
    const [activity] = useState([
      { id: "p1", content: "Shipped a better profile editor today. Next up: analytics!", likes: 23 },
      { id: "p2", content: "Community feedback has been incredible this week.", likes: 17 },
    ]);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section>
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-4 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
      <Avatar className="h-16 w-16"><AvatarFallback>ME</AvatarFallback></Avatar>
      <div>
      <h1 className="text-2xl font-semibold text-foreground">Jordan Lee</h1>
      <p className="text-sm text-muted-foreground">@jordanlee • Building social products</p>
      </div>
      </div>
      <Button variant="outline" className="w-fit">
      <Edit3 className="mr-2 h-4 w-4" /> Edit profile
      </Button>
      </div>

      <div className="flex gap-2">
      <Badge variant="secondary">1.2K Followers</Badge>
      <Badge variant="secondary">386 Following</Badge>
      <Badge variant="secondary">48 Posts</Badge>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
      <TabsTrigger value="posts">Posts</TabsTrigger>
      <TabsTrigger value="replies">Replies</TabsTrigger>
      <TabsTrigger value="media">Media</TabsTrigger>
      </TabsList>
      </Tabs>
      </CardContent>
      </Card>
      </section>
      );
          )
  <section className="space-y-4">
      <Card className="border-border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle className="text-lg">Recent activity</CardTitle>
      <Button variant="ghost" size="sm">See all</Button>
      </CardHeader>
      <CardContent className="space-y-4">
      {activity.map((item, index) => (
      <div key={item.id} className="space-y-4">
      <PostCard authorName="Jordan Lee" handle="@jordanlee" content={item.content} initialLikes={item.likes} />
      {index < activity.length - 1 && <Separator />}
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}