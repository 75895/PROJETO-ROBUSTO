import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, BookOpen, Trash2, Edit2, QrCode } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Cardapios() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    ativo: true,
  });

  const [cardapios, setCardapios] = useState<any[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome) {
      toast.error("Preencha o nome do cardápio");
      return;
    }
    
    const novoCardapio = {
      id: Date.now(),
      ...formData,
      dataCriacao: new Date().toLocaleDateString("pt-BR"),
    };
    
    setCardapios([...cardapios, novoCardapio]);
    toast.success("Cardápio criado com sucesso!");
    setOpen(false);
    setFormData({
      nome: "",
      descricao: "",
      ativo: true,
    });
  };

  const handleDelete = (id: number) => {
    setCardapios(cardapios.filter((c) => c.id !== id));
    toast.success("Cardápio removido");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-purple-600" />
              Cardápios Digitais
            </h1>
            <p className="text-slate-600 mt-1">
              Crie e gerencie cardápios com QR codes para suas mesas
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Novo Cardápio
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Novo Cardápio</DialogTitle>
                <DialogDescription>
                  Crie um novo cardápio digital para seu restaurante
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome do Cardápio *</Label>
                  <Input
                    id="nome"
                    placeholder="Ex: Cardápio Principal"
                    value={formData.nome}
                    onChange={(e) =>
                      setFormData({ ...formData, nome: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição</Label>
                  <textarea
                    id="descricao"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md"
                    rows={3}
                    placeholder="Descrição do cardápio"
                    value={formData.descricao}
                    onChange={(e) =>
                      setFormData({ ...formData, descricao: e.target.value })
                    }
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="ativo"
                    checked={formData.ativo}
                    onChange={(e) =>
                      setFormData({ ...formData, ativo: e.target.checked })
                    }
                  />
                  <Label htmlFor="ativo">Ativar cardápio</Label>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  Criar Cardápio
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {cardapios.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600 text-center py-8">
                Nenhum cardápio criado. Clique em "Novo Cardápio" para começar.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {cardapios.map((cardapio) => (
              <Card key={cardapio.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{cardapio.nome}</CardTitle>
                        {cardapio.ativo && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                            Ativo
                          </span>
                        )}
                      </div>
                      <CardDescription className="mt-2">
                        {cardapio.descricao || "Sem descrição"}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        <QrCode className="w-4 h-4" />
                        QR Code
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600"
                        onClick={() => handleDelete(cardapio.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-500">
                    Criado em: {cardapio.dataCriacao}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Informação */}
        <Card className="bg-purple-50 border-purple-200">
          <CardHeader>
            <CardTitle className="text-purple-900">Como Funciona</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-purple-800 space-y-2">
            <p>
              1. <strong>Crie um cardápio</strong> - Defina o nome e descrição
            </p>
            <p>
              2. <strong>Adicione pratos</strong> - Selecione as fichas técnicas para incluir
            </p>
            <p>
              3. <strong>Gere QR codes</strong> - Um código único por mesa
            </p>
            <p>
              4. <strong>Compartilhe</strong> - Clientes acessam via smartphone
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
