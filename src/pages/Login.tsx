import { Logo } from "@/components/Logo";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      
      <Card className="relative w-full max-w-md border-border bg-card/80 p-8 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <Logo size="lg" showText />
          </div>
          <p className="text-muted-foreground">Acesse sua conta bancária digital</p>
        </div>

        <Tabs defaultValue="usuario" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted/30">
            <TabsTrigger value="usuario" className="gap-2">
              <User className="h-4 w-4" />
              Usuário
            </TabsTrigger>
            <TabsTrigger value="admin" className="gap-2">
              <Shield className="h-4 w-4" />
              Admin
            </TabsTrigger>
          </TabsList>

          <TabsContent value="usuario">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="user-email">Email</Label>
                <Input
                  id="user-email"
                  type="email"
                  placeholder="seu@email.com"
                  className="bg-muted/30"
                  required
                />
              </div>

              <div>
                <Label htmlFor="user-password">Senha</Label>
                <Input
                  id="user-password"
                  type="password"
                  placeholder="••••••••"
                  className="bg-muted/30"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <a href="#" className="text-primary hover:underline">
                  Esqueceu a senha?
                </a>
                <a href="#" className="text-primary hover:underline">
                  Criar conta
                </a>
              </div>

              <Button type="submit" className="w-full gap-2 bg-gradient-primary hover:opacity-90">
                Entrar
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="admin">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="admin-email">Email Admin</Label>
                <Input
                  id="admin-email"
                  type="email"
                  placeholder="admin@abbank.com.br"
                  className="bg-muted/30"
                  required
                />
              </div>

              <div>
                <Label htmlFor="admin-password">Senha</Label>
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="••••••••"
                  className="bg-muted/30"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <a href="#" className="text-primary hover:underline">
                  Esqueceu a senha?
                </a>
              </div>

              <Button type="submit" className="w-full gap-2 bg-gradient-primary hover:opacity-90">
                <Shield className="h-4 w-4" />
                Entrar como Admin
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="mt-6 text-center text-xs text-muted-foreground">
          <p>Protegido por criptografia de ponta a ponta</p>
          <p className="mt-1">© 2024 A★B Bank. Todos os direitos reservados.</p>
        </div>
      </Card>
    </div>
  );
};

export default Login;
