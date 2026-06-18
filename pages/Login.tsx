import { Github } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [status, setStatus] = useState("");
  const [provider, setProvider] = useState("");

  const onSubmit = () => {
    setStatus("Logged in (demo)");
  };

  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="w-full min-w-0 flex flex-col gap-4 py-4">
        <section className="mx-auto w-full max-w-md">
          <Card className="border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle>Log in</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={remember}
                  onCheckedChange={(checked) => setRemember(checked === true)}
                />
                <Label htmlFor="remember">Remember me</Label>
              </div>

              <Button className="w-full" onClick={onSubmit} disabled={!email || !password}>
                Log in
              </Button>

              {status && <p className="text-center text-sm text-primary">{status}</p>}

              <p className="text-center text-sm text-muted-foreground">
                New here?{" "}
                <Link to="/signup" className="text-primary underline">
                  Create an account
                </Link>
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto w-full max-w-md">
          <Card className="border-border bg-card shadow-sm">
            <CardContent className="space-y-4 p-4">
              <div className="flex items-center gap-3">
                <Separator className="flex-1" />
                <span className="text-xs uppercase tracking-wide text-muted-foreground">
                  Or continue with
                </span>
                <Separator className="flex-1" />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Button variant="outline" onClick={() => setProvider("Google")}>
                  Google
                </Button>
                <Button variant="outline" onClick={() => setProvider("GitHub")}>
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </Button>
              </div>

              {provider && <p className="text-sm text-muted-foreground">Selected: {provider}</p>}
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
