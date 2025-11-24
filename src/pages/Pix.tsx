import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send, QrCode, Copy, Check, Download } from "lucide-react";
import { useState } from "react";

const Pix = () => {
  const [copied, setCopied] = useState(false);
  const myPixKey = "contato@abbank.com.br";

  const handleCopyKey = () => {
    navigator.clipboard.writeText(myPixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Layout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-black text-foreground">PIX</h1>
          <p className="text-muted-foreground">Envie e receba pagamentos instantâneos</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Send PIX */}
          <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-gradient-primary p-2.5">
                <Send className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Enviar PIX</h2>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="recipient-key">Chave PIX ou ID do Destinatário</Label>
                <Input
                  id="recipient-key"
                  placeholder="email@exemplo.com, CPF, telefone ou ID"
                  className="bg-muted/30"
                />
              </div>

              <div>
                <Label htmlFor="amount">Valor (R$)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0,00"
                  className="bg-muted/30"
                />
              </div>

              <div>
                <Label htmlFor="description">Descrição (Opcional)</Label>
                <Input
                  id="description"
                  placeholder="Ex: Almoço, presente, pagamento..."
                  className="bg-muted/30"
                />
              </div>

              <Button className="w-full gap-2 bg-gradient-primary hover:opacity-90">
                <Send className="h-4 w-4" />
                Enviar PIX
              </Button>
            </div>
          </Card>

          {/* Receive PIX */}
          <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-gradient-primary p-2.5">
                <QrCode className="h-6 w-6 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground">Receber PIX</h2>
            </div>

            <div className="space-y-6">
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">Minha Chave PIX</p>
                <div className="flex items-center gap-2">
                  <Input
                    value={myPixKey}
                    readOnly
                    className="bg-muted/30 font-mono text-sm"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyKey}
                    className="shrink-0"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-muted/20 p-4">
                <p className="mb-3 text-center text-sm text-muted-foreground">
                  QR Code para receber
                </p>
                <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-lg bg-white">
                  <QrCode className="h-32 w-32 text-background" />
                </div>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Compartilhe este QR Code para receber pagamentos
                </p>
              </div>

              <Button variant="outline" className="w-full gap-2">
                <Download className="h-4 w-4" />
                Baixar QR Code
              </Button>
            </div>
          </Card>
        </div>

        {/* Recent PIX Transactions */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <h2 className="mb-4 text-lg font-bold text-foreground">Últimas Transações PIX</h2>
          <div className="space-y-3">
            {[
              { type: "sent", name: "Maria Santos", value: "150,00", date: "Hoje, 14:30" },
              { type: "received", name: "Pedro Costa", value: "85,00", date: "Hoje, 10:15" },
              { type: "sent", name: "Ana Silva", value: "200,00", date: "Ontem, 18:45" },
            ].map((transaction, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div className={`rounded-full p-2 ${
                    transaction.type === "received" ? "bg-success/20" : "bg-primary/20"
                  }`}>
                    <Send className={`h-4 w-4 ${
                      transaction.type === "received" ? "text-success rotate-180" : "text-primary"
                    }`} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{transaction.name}</p>
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <p className={`text-lg font-bold ${
                  transaction.type === "received" ? "text-success" : "text-foreground"
                }`}>
                  {transaction.type === "received" ? "+" : "-"} R$ {transaction.value}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Pix;
