import { useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Separator } from "./ui/separator";
import { Heart, MessageCircle, Repeat2 } from "lucide-react";

type PostCardProps = {
  authorName?: string;
  handle?: string;
  content?: string;
  initialLikes?: number;
};

export default function PostCard({
  authorName = "Alex Rivera",
  handle = "@alexr",
  content = "Building this social app in public. Loving the community feedback so far!",
  initialLikes = 12,
}: PostCardProps) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <Card className="border-border bg-card shadow-sm transition-colors duration-200">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{authorName.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-foreground">{authorName}</p>
            <p className="text-sm text-muted-foreground">{handle}</p>
          </div>
        </div>
        <Badge variant="secondary">Trending</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-foreground">{content}</p>
      </CardContent>
      <Separator />
      <CardFooter className="flex items-center gap-2 pt-4">
        <Button variant="ghost" size="sm" onClick={() => setLikes((current) => current + 1)}>
          <Heart className="mr-2 h-4 w-4" /> {likes}
        </Button>
        <Button variant="ghost" size="sm">
          <MessageCircle className="mr-2 h-4 w-4" /> Comment
        </Button>
        <Button variant="ghost" size="sm">
          <Repeat2 className="mr-2 h-4 w-4" /> Share
        </Button>
      </CardFooter>
    </Card>
  );
}