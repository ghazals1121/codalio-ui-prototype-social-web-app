import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { Textarea } from "../components/ui/textarea";

import { ImagePlus, Send } from "lucide-react";
import { useState } from "react";

export default function CreatePost() {
    const [content, setContent] = useState("");
    const [mediaUrl, setMediaUrl] = useState("");
    const [status, setStatus] = useState("");
    const onSubmit = () => {
      setStatus("Post published");
      window.setTimeout(() => setStatus(""), 1200);
    };
    const [audience, setAudience] = useState("public");
    const [allowComments, setAllowComments] = useState(true);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-6">
          <section>
      <Card className="border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle>Compose a post</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <Textarea
      value={content}
      onChange={(event) => setContent(event.target.value)}
      placeholder="Share an update, photo, or thought..."
      className="min-h-40"
      />
      <Input
      value={mediaUrl}
      onChange={(event) => setMediaUrl(event.target.value)}
      placeholder="Optional media URL"
      />
      <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" onClick={() => setMediaUrl("https://")}> 
      <ImagePlus className="mr-2 h-4 w-4" /> Add media
      </Button>
      <Button onClick={onSubmit} disabled={!content.trim()}>
      <Send className="mr-2 h-4 w-4" /> Publish
      </Button>
      {status && <Badge variant="secondary">{status}</Badge>}
      </div>
      </CardContent>
      </Card>
      </section>
  <section>
      <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-4 p-6">
      <div className="space-y-2">
      <Label>Who can view this post?</Label>
      <Select value={audience} onValueChange={setAudience}>
      <SelectTrigger>
      <SelectValue placeholder="Select audience" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="public">Public</SelectItem>
      <SelectItem value="followers">Followers only</SelectItem>
      <SelectItem value="close_friends">Close friends</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <div>
      <p className="text-sm font-medium text-foreground">Allow comments</p>
      <p className="text-xs text-muted-foreground">Let your followers reply to this post</p>
      </div>
      <Switch checked={allowComments} onCheckedChange={setAllowComments} />
      </div>
      <Button variant="secondary">Save as draft</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}