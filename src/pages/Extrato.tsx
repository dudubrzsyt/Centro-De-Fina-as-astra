import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Download, Plus, Edit, Trash2, FileText } from "lucide-react";
import { useState } from "react";

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: "entrada" | "saida";
  category: string;
}

const Extrato = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: "1", date: "2024-01-15", description: "Salário", amount: 5000, type: "entrada", category: "Receita" },
    { id: "2", date: "2024-01-14", description: "Aluguel", amount: 1500, type: "saida", category: "Moradia" },
    { id: "3", date: "2024-01-13", description: "Supermercado", amount: 350, type: "saida", category: "Alimentação" },
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <Layout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-foreground">Extrato Bancário</h1>
            <p className="text-muted-foreground">Gerencie suas transações e envie extratos</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" />
              Enviar PDF
            </Button>
            <Button className="gap-2 bg-gradient-primary hover:opacity-90">
              <Plus className="h-4 w-4" />
              Nova Transação
            </Button>
          </div>
        </div>

        {/* Form Section */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <h2 className="mb-4 text-lg font-bold text-foreground">
            {isEditing ? "Editar Transação" : "Adicionar Transação"}
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <Label htmlFor="date">Data</Label>
              <Input id="date" type="date" className="bg-muted/30" />
            </div>
            <div>
              <Label htmlFor="description">Descrição</Label>
              <Input id="description" placeholder="Ex: Compra no supermercado" className="bg-muted/30" />
            </div>
            <div>
              <Label htmlFor="amount">Valor (R$)</Label>
              <Input id="amount" type="number" placeholder="0,00" className="bg-muted/30" />
            </div>
            <div>
              <Label htmlFor="type">Tipo</Label>
              <select id="type" className="flex h-10 w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm">
                <option value="entrada">Entrada</option>
                <option value="saida">Saída</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <Button className="bg-gradient-primary hover:opacity-90">
              {isEditing ? "Atualizar" : "Adicionar"}
            </Button>
            {isEditing && (
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancelar
              </Button>
            )}
          </div>
        </Card>

        {/* Transactions List */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Transações Recentes</h2>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
          </div>
          
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    transaction.type === "entrada" ? "bg-success/20" : "bg-destructive/20"
                  }`}>
                    <FileText className={`h-5 w-5 ${
                      transaction.type === "entrada" ? "text-success" : "text-destructive"
                    }`} />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{transaction.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(transaction.date).toLocaleDateString()} • {transaction.category}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className={`text-lg font-bold ${
                    transaction.type === "entrada" ? "text-success" : "text-foreground"
                  }`}>
                    {transaction.type === "entrada" ? "+" : "-"} R$ {transaction.amount.toFixed(2)}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsEditing(true);
                        setEditingId(transaction.id);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Extrato;
