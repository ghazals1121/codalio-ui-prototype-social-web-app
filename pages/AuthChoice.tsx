import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

import { Github } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function AuthChoice() {
    const [social, setSocial] = useState("");
    const benefits = ["Follow creators", "Get personalized feeds", "Engage instantly"];
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-4 py-6">
          <section className="mx-auto w-full max-w-2xl">
      <Card className="border-border bg-card shadow-sm">
      <CardHeader className="text-center">
      <CardTitle>Join the community</CardTitle>
      <CardDescription>Choose how you'd like to continue.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
      <Button asChild className="w-full"><Link to="/login">Log In</Link></Button>
      <Button asChild variant="outline" className="w-full"><Link to="/signup">Sign Up</Link></Button>
      <div className="flex items-center gap-3 py-1">
      <Separator className="flex-1" />
      <span className="text-xs text-muted-foreground">or</span>
      <Separator className="flex-1" />
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <Button variant="secondary" onClick={() => setSocial("Google")}>Continue with Google</Button>
      <Button variant="secondary" onClick={() => setSocial("GitHub")}>
      <Github className="mr-2 h-4 w-4" /> Continue with GitHub
      </Button>
      </div>
      {social && <p className="text-sm text-muted-foreground">Selected provider: {social}</p>}
      </CardContent>
      </Card>
      </section>
  <section className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
      {benefits.map((benefit) => (
      <Card key={benefit} className="border-border bg-card shadow-sm">
      <CardContent className="space-y-2 p-4">
      <Badge variant="secondary">Benefit</Badge>
      <p className="text-sm text-foreground">{benefit}</p>
      </CardContent>
      </Card>
      ))}
      </section>
      </div>
    </div>
  );
}