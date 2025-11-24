import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { User, Lock, Bell, Shield, Mail } from "lucide-react";

const Configuracoes = () => {
  return (
    <Layout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-black text-foreground">Configurações</h1>
          <p className="text-muted-foreground">Gerencie sua conta e preferências</p>
        </div>

        {/* Profile Settings */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-gradient-primary p-2.5">
              <User className="h-5 w-5 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Perfil</h2>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="name">Nome Completo</Label>
                <Input id="name" defaultValue="Usuário A★B Bank" className="bg-muted/30" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="usuario@abbank.com.br" className="bg-muted/30" />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input id="phone" defaultValue="(11) 98765-4321" className="bg-muted/30" />
              </div>
              <div>
                <Label htmlFor="cpf">CPF</Label>
                <Input id="cpf" defaultValue="123.456.789-00" className="bg-muted/30" />
              </div>
            </div>

            <Button className="bg-gradient-primary hover:opacity-90">
              Salvar Alterações
            </Button>
          </div>
        </Card>

        {/* Security Settings */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-gradient-primary p-2.5">
              <Lock className="h-5 w-5 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Segurança</h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="current-password">Senha Atual</Label>
              <Input id="current-password" type="password" className="bg-muted/30" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="new-password">Nova Senha</Label>
                <Input id="new-password" type="password" className="bg-muted/30" />
              </div>
              <div>
                <Label htmlFor="confirm-password">Confirmar Senha</Label>
                <Input id="confirm-password" type="password" className="bg-muted/30" />
              </div>
            </div>

            <Button className="bg-gradient-primary hover:opacity-90">
              Alterar Senha
            </Button>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-gradient-primary p-2.5">
              <Bell className="h-5 w-5 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Notificações</h2>
          </div>

          <div className="space-y-4">
            {[
              { id: "email-notifications", label: "Notificações por Email", icon: Mail },
              { id: "transaction-alerts", label: "Alertas de Transações", icon: Shield },
              { id: "promotional", label: "Ofertas Promocionais", icon: Bell },
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4">
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-muted-foreground" />
                  <Label htmlFor={item.id} className="cursor-pointer font-medium text-foreground">
                    {item.label}
                  </Label>
                </div>
                <Switch id={item.id} />
              </div>
            ))}
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/50 bg-card/50 p-6 backdrop-blur-sm">
          <h2 className="mb-4 text-lg font-bold text-destructive">Zona de Perigo</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Ações irreversíveis que afetam permanentemente sua conta.
          </p>
          <Button variant="destructive">Excluir Conta</Button>
        </Card>
      </div>
    </Layout>
  );
};

export default Configuracoes;
