import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Table2, Trash2, Edit2, Users, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Mesas() {
  const [open, setOpen] = useState(false);
  const [mesas, setMesas] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    numero: "",
    capacidade: "",
    localizacao: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.numero || !formData.capacidade) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    // Verificar se mesa já existe
    if (mesas.some(m => m.numero === formData.numero)) {
      toast.error("Mesa número " + formData.numero + " já existe");
      return;
    }

    const novaMesa = {
      id: Date.now(),
      numero: formData.numero,
      capacidade: formData.capacidade,
      localizacao: formData.localizacao,
      status: "disponível",
      dataCriacao: new Date().toLocaleDateString("pt-BR"),
    };

    setMesas([...mesas, novaMesa]);
    toast.success(`Mesa ${formData.numero} criada com sucesso`);
    setOpen(false);
    setFormData({
      numero: "",
      capacidade: "",
      localizacao: "",
    });
  };

  const handleDelete = (id: number) => {
    setMesas(mesas.filter(m => m.id !== id));
    toast.success("Mesa removida");
  };

  const handleAbrirMesa = (mesa: any) => {
    toast.success(`Mesa ${mesa.numero} aberta! Redirecionando para PDV...`);
    // Aqui você redirecionaria para o PDV
  };

  const statusColors: { [key: string]: string } = {
    disponível: "bg-green-100 text-green-700",
    ocupada: "bg-red-100 text-red-700",
    reservada: "bg-yellow-100 text-yellow-700",
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Table2 className="w-8 h-8 text-blue-600" />
              Mesas
            </h1>
            <p className="text-slate-600 mt-1">
              Gerencie as mesas do seu restaurante
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Nova Mesa
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Criar Nova Mesa</DialogTitle>
                <DialogDescription>
                  Configure uma nova mesa para o seu restaurante
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="numero">Número da Mesa *</Label>
                  <Input
                    id="numero"
                    type="number"
                    placeholder="Ex: 1, 2, 3..."
                    value={formData.numero}
                    onChange={(e) =>
                      setFormData({ ...formData, numero: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="capacidade">Capacidade (Pessoas) *</Label>
                  <Input
                    id="capacidade"
                    type="number"
                    placeholder="Ex: 4, 6, 8..."
                    value={formData.capacidade}
                    onChange={(e) =>
                      setFormData({ ...formData, capacidade: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="localizacao">Localização</Label>
                  <Input
                    id="localizacao"
                    placeholder="Ex: Próximo à janela, Canto do salão..."
                    value={formData.localizacao}
                    onChange={(e) =>
                      setFormData({ ...formData, localizacao: e.target.value })
                    }
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Criar Mesa
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Total de Mesas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{mesas.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Mesas Disponíveis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {mesas.filter(m => m.status === "disponível").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Mesas Ocupadas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {mesas.filter(m => m.status === "ocupada").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Capacidade Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {mesas.reduce((sum, m) => sum + parseInt(m.capacidade), 0)} pessoas
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Grid de Mesas */}
        {mesas.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600 text-center py-8">
                Nenhuma mesa cadastrada. Clique em "Nova Mesa" para começar.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mesas.map((mesa) => (
              <Card key={mesa.id} className={`hover:shadow-lg transition-all cursor-pointer ${mesa.status === "ocupada" ? "border-red-200" : "border-green-200"}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <Table2 className="w-5 h-5 text-blue-600" />
                        <CardTitle className="text-2xl font-bold">
                          Mesa {mesa.numero}
                        </CardTitle>
                      </div>
                      <span className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${statusColors[mesa.status] || statusColors["disponível"]}`}>
                        {mesa.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600"
                        onClick={() => handleDelete(mesa.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        Capacidade
                      </p>
                      <p className="text-lg font-semibold text-slate-900">
                        {mesa.capacidade} pessoas
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Criada em
                      </p>
                      <p className="text-sm text-slate-600">
                        {mesa.dataCriacao}
                      </p>
                    </div>
                  </div>

                  {mesa.localizacao && (
                    <div>
                      <p className="text-xs text-slate-500">Localização</p>
                      <p className="text-sm text-slate-600">{mesa.localizacao}</p>
                    </div>
                  )}

                  <Button
                    onClick={() => handleAbrirMesa(mesa)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  >
                    Abrir Mesa no PDV
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
