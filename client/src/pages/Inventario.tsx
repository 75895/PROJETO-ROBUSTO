import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, ClipboardList, Trash2, CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Inventario() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    dataInventario: new Date().toISOString().split("T")[0],
  });

  const [inventarios, setInventarios] = useState<any[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome) {
      toast.error("Preencha o nome do inventário");
      return;
    }

    const novoInventario = {
      id: Date.now(),
      ...formData,
      status: "Em Andamento",
      itens: 0,
    };

    setInventarios([...inventarios, novoInventario]);
    toast.success("Inventário criado com sucesso!");
    setOpen(false);
    setFormData({
      nome: "",
      dataInventario: new Date().toISOString().split("T")[0],
    });
  };

  const handleDelete = (id: number) => {
    setInventarios(inventarios.filter((i) => i.id !== id));
    toast.success("Inventário removido");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <ClipboardList className="w-8 h-8 text-blue-600" />
              Inventário
            </h1>
            <p className="text-slate-600 mt-1">
              Realize contagens físicas de estoque
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Novo Inventário
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Novo Inventário</DialogTitle>
                <DialogDescription>
                  Inicie uma contagem física de estoque
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome do Inventário *</Label>
                  <Input
                    id="nome"
                    placeholder="Ex: Inventário Mensal - Novembro"
                    value={formData.nome}
                    onChange={(e) =>
                      setFormData({ ...formData, nome: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataInventario">Data do Inventário *</Label>
                  <Input
                    id="dataInventario"
                    type="date"
                    value={formData.dataInventario}
                    onChange={(e) =>
                      setFormData({ ...formData, dataInventario: e.target.value })
                    }
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Criar Inventário
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {inventarios.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600 text-center py-8">
                Nenhum inventário criado. Clique em "Novo Inventário" para começar.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {inventarios.map((inventario) => (
              <Card key={inventario.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{inventario.nome}</CardTitle>
                        {inventario.status === "Em Andamento" && (
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            {inventario.status}
                          </span>
                        )}
                        {inventario.status === "Finalizado" && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            {inventario.status}
                          </span>
                        )}
                      </div>
                      <CardDescription className="mt-2">
                        Data: {new Date(inventario.dataInventario).toLocaleDateString("pt-BR")}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600"
                        onClick={() => handleDelete(inventario.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-sm text-slate-600">Itens Contados</p>
                      <p className="text-xl font-bold">{inventario.itens}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-sm text-slate-600">Status</p>
                      <p className="text-xl font-bold">{inventario.status}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Informação */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Processo de Inventário</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-blue-800 space-y-2">
            <p>
              1. <strong>Crie um inventário</strong> - Defina a data e nome
            </p>
            <p>
              2. <strong>Registre quantidades</strong> - Conte fisicamente cada item
            </p>
            <p>
              3. <strong>Compare com sistema</strong> - Identifique divergências
            </p>
            <p>
              4. <strong>Finalize</strong> - Ajuste o estoque conforme necessário
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
