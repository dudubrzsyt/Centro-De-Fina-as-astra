import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { BookOpen, Plus, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

interface Reflection {
  id: string;
  date: string;
  title: string;
  content: string;
}

const Reflexoes = () => {
  const [reflections, setReflections] = useState<Reflection[]>([
    {
      id: "1",
      date: "2024-01-15",
      title: "Meta de economia para 2024",
      content: "Preciso economizar 20% do meu salário mensalmente para alcançar minha meta de viagem no final do ano.",
    },
    {
      id: "2",
      date: "2024-01-10",
      title: "Revisão de gastos",
      content: "Gastei muito com delivery esse mês. Vou tentar cozinhar mais em casa.",
    },
  ]);

  return (
    <Layout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-foreground">Reflexões Financeiras</h1>
            <p className="text-muted-foreground">Anote suas metas, aprendizados e reflexões</p>
          </div>
          <Button className="gap-2 bg-gradient-primary hover:opacity-90">
            <Plus className="h-4 w-4" />
            Nova Reflexão
          </Button>
        </div>

        {/* New Reflection Form */}
        <Card className="border-border bg-card/50 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-gradient-primary p-2.5">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Criar Nova Reflexão</h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Título</Label>
              <input
                id="title"
                type="text"
                placeholder="Ex: Planejamento para o próximo mês"
                className="flex h-10 w-full rounded-md border border-input bg-muted/30 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="content">Conteúdo</Label>
              <Textarea
                id="content"
                placeholder="Escreva suas reflexões sobre suas finanças..."
                className="min-h-[120px] bg-muted/30"
              />
            </div>

            <Button className="bg-gradient-primary hover:opacity-90">
              Salvar Reflexão
            </Button>
          </div>
        </Card>

        {/* Reflections List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">Minhas Reflexões</h2>
          {reflections.map((reflection) => (
            <Card
              key={reflection.id}
              className="border-border bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover-lift"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <h3 className="text-lg font-bold text-foreground">{reflection.title}</h3>
                    <span className="text-sm text-muted-foreground">
                      {new Date(reflection.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{reflection.content}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Reflexoes;
