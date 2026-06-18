import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [email, setEmail] = useState("");
    const [joined, setJoined] = useState(false);
    const proof = [
      { label: "Active creators", value: "2K+" },
      { label: "Daily interactions", value: "18K+" },
      { label: "Communities", value: "120+" },
    ];
    const features = [
      { title: "Real-time likes & comments" },
      { title: "Personalized feed" },
      { title: "Creator-friendly profiles" },
      { title: "Admin moderation tools" },
    ];
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-8 px-4 py-6 md:px-6 md:py-8">
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="border-border bg-card shadow-sm">
      <CardHeader className="space-y-4">
      <Badge className="w-fit bg-primary/10 text-primary hover:bg-primary/10">
      <Sparkles className="mr-2 h-3 w-3" />
      Social Web App
      </Badge>
      <CardTitle className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
      Connect, share, and discover in real time
      </CardTitle>
      <CardDescription className="text-base text-muted-foreground">
      A clean social space for conversations, creators, and communities.
      </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
      <Button asChild>
      <Link to="/signup" className="inline-flex items-center gap-2">
      Get Started <ArrowRight className="h-4 w-4" />
      </Link>
      </Button>
      <Button asChild variant="outline">
      <Link to="/login">Log In</Link>
      </Button>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
      <Input
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      placeholder="Enter your email for updates"
      aria-label="Email"
      />
      <Button variant="secondary" onClick={() => setJoined(Boolean(email.trim()))}>
      {joined ? "You're in" : "Notify Me"}
      </Button>
      </div>
      </CardContent>
      </Card>

      <Card className="border-border bg-gradient-to-br from-primary/10 via-background to-accent/10 shadow-sm">
      <CardContent className="flex h-full flex-col justify-between p-6">
      <div>
      <p className="text-sm font-medium text-muted-foreground">Live community pulse</p>
      <p className="mt-2 text-4xl font-bold text-foreground">18K+</p>
      <p className="text-sm text-muted-foreground">daily interactions and growing</p>
      </div>
      <div className="rounded-lg border border-border bg-card/70 p-4">
      <p className="text-sm text-foreground">{joined ? `Welcome aboard, ${email || "friend"}!` : "Join now to personalize your social feed from day one."}</p>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="space-y-4">
      <div className="flex items-center justify-between">
      <h2 className="text-xl font-semibold text-foreground">Trusted by early communities</h2>
      <Badge variant="secondary">Invite-only beta</Badge>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {proof.map((item) => (
      <Card key={item.label} className="border-border bg-card shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
      <Avatar>
      <AvatarFallback>{item.label.slice(0, 2).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div>
      <p className="text-2xl font-bold text-foreground">{item.value}</p>
      <p className="text-sm text-muted-foreground">{item.label}</p>
      </div>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Built for social engagement</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {features.map((feature) => (
      <Card key={feature.title} className="border-border bg-card shadow-sm">
      <CardHeader>
      <CardTitle className="flex items-center gap-2 text-base">
      <Check className="h-4 w-4 text-primary" />
      {feature.title}
      </CardTitle>
      </CardHeader>
      <CardContent>
      <Button variant="ghost" className="px-0 text-primary hover:text-primary">
      Learn more
      </Button>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section>
      <Card className="border-border bg-primary text-primary-foreground shadow-md">
      <CardContent className="flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center">
      <div>
      <p className="text-2xl font-semibold">Ready to join the conversation?</p>
      <p className="text-sm text-primary-foreground/80">Create your account in seconds and start connecting.</p>
      </div>
      <Button asChild variant="secondary">
      <Link to="/signup">Create your account</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}