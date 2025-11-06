import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Package, Trash2, Edit2 } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Ingredientes() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    unidadeMedida: "",
    custoUnitario: "",
    estoqueAtual: "",
    estoqueMinimo: "",
    fornecedor: "",
  });

  const { data: ingredientes = [], isLoading, refetch } = trpc.ingredientes.list.useQuery();
  const createMutation = trpc.ingredientes.create.useMutation({
    onSuccess: () => {
      toast.success("Ingrediente criado com sucesso!");
      setOpen(false);
      setFormData({
        nome: "",
        unidadeMedida: "",
        custoUnitario: "",
        estoqueAtual: "",
        estoqueMinimo: "",
        fornecedor: "",
      });
      refetch();
    },
    onError: (error) => {
      toast.error("Erro ao criar ingrediente: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.unidadeMedida || !formData.custoUnitario) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }
    createMutation.mutate(formData);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-8 h-8 text-green-600" />
              Ingredientes
            </h1>
            <p className="text-slate-600 mt-1">
              Gerencie os ingredientes do seu restaurante
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-green-600 hover:bg-green-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Novo Ingrediente
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar Novo Ingrediente</DialogTitle>
                <DialogDescription>
                  Preencha os dados do ingrediente
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome do Ingrediente *</Label>
                  <Input
                    id="nome"
                    placeholder="Ex: Farinha de Trigo"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unidade">Unidade de Medida *</Label>
                  <Input
                    id="unidade"
                    placeholder="Ex: kg, L, un"
                    value={formData.unidadeMedida}
                    onChange={(e) => setFormData({ ...formData, unidadeMedida: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="custo">Custo Unitário (R$) *</Label>
                  <Input
                    id="custo"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.custoUnitario}
                    onChange={(e) => setFormData({ ...formData, custoUnitario: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estoque">Estoque Atual *</Label>
                  <Input
                    id="estoque"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.estoqueAtual}
                    onChange={(e) => setFormData({ ...formData, estoqueAtual: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minimo">Estoque Mínimo *</Label>
                  <Input
                    id="minimo"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.estoqueMinimo}
                    onChange={(e) => setFormData({ ...formData, estoqueMinimo: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fornecedor">Fornecedor</Label>
                  <Input
                    id="fornecedor"
                    placeholder="Nome do fornecedor (opcional)"
                    value={formData.fornecedor}
                    onChange={(e) => setFormData({ ...formData, fornecedor: e.target.value })}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={createMutation.isPending}
                >
                  {createMutation.isPending ? "Salvando..." : "Salvar Ingrediente"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600">Carregando ingredientes...</p>
            </CardContent>
          </Card>
        ) : ingredientes.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600 text-center py-8">
                Nenhum ingrediente cadastrado. Clique em "Novo Ingrediente" para começar.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {ingredientes.map((ingrediente) => (
              <Card key={ingrediente.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{ingrediente.nome}</CardTitle>
                      <CardDescription>
                        Fornecedor: {ingrediente.fornecedor || "Não informado"}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-slate-600">Unidade</p>
                      <p className="font-semibold">{ingrediente.unidadeMedida}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Custo Unitário</p>
                      <p className="font-semibold">R$ {parseFloat(ingrediente.custoUnitario as any).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Estoque Atual</p>
                      <p className="font-semibold">{parseFloat(ingrediente.estoqueAtual as any).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Estoque Mínimo</p>
                      <p className="font-semibold">{parseFloat(ingrediente.estoqueMinimo as any).toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
