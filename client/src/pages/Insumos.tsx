import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Boxes, Trash2, Edit2, Eye, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function Insumos() {
  const [open, setOpen] = useState(false);
  const [insumos, setInsumos] = useState<any[]>([]);
  const [proximoCodigo, setProximoCodigo] = useState(1001);
  const [formData, setFormData] = useState({
    codigo: "",
    nome: "",
    unidade: "",
    custoUnitario: "",
    estoque: "",
    descricao: "",
  });

  useEffect(() => {
    // Calcular próximo código disponível
    if (insumos.length > 0) {
      const maxCodigo = Math.max(...insumos.map(i => parseInt(i.codigo)));
      setProximoCodigo(maxCodigo + 1);
    } else {
      setProximoCodigo(1001);
    }
  }, [insumos]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nome || !formData.unidade || !formData.custoUnitario) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    // Validar se o nome está em maiúscula
    if (formData.nome !== formData.nome.toUpperCase()) {
      toast.error("❌ Nome do insumo deve ser em LETRAS MAIÚSCULAS");
      return;
    }

    const novoInsumo = {
      id: Date.now(),
      codigo: proximoCodigo.toString(),
      nome: formData.nome,
      unidade: formData.unidade,
      custoUnitario: formData.custoUnitario,
      estoque: formData.estoque || "0",
      descricao: formData.descricao,
      dataCriacao: new Date().toLocaleDateString("pt-BR"),
    };

    setInsumos([...insumos, novoInsumo]);
    toast.success(`Insumo criado com código ${proximoCodigo}`);
    setOpen(false);
    setFormData({
      codigo: "",
      nome: "",
      unidade: "",
      custoUnitario: "",
      estoque: "",
      descricao: "",
    });
  };

  const handleDelete = (id: number) => {
    setInsumos(insumos.filter(i => i.id !== id));
    toast.success("Insumo removido");
  };

  const unidades = ["KG", "L", "UN", "G", "ML", "CAIXA", "PACOTE", "DÚZIA"];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Boxes className="w-8 h-8 text-orange-600" />
              Insumos
            </h1>
            <p className="text-slate-600 mt-1">
              Gerencie ingredientes e matérias-primas (Códigos 1001+)
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-600 hover:bg-orange-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Novo Insumo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Criar Novo Insumo</DialogTitle>
                <DialogDescription>
                  Código automático: <strong className="text-orange-600">{proximoCodigo}</strong>
                </DialogDescription>
              </DialogHeader>

              {/* Aviso de Maiúscula */}
              <div className="flex gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-900">Nome em MAIÚSCULA</p>
                  <p className="text-sm text-amber-800">
                    O nome do insumo deve ser digitado em LETRAS MAIÚSCULAS
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome do Insumo * (MAIÚSCULA)</Label>
                    <Input
                      id="nome"
                      placeholder="Ex: TOMATE CAQUI"
                      value={formData.nome}
                      onChange={(e) =>
                        setFormData({ ...formData, nome: e.target.value })
                      }
                      className={formData.nome && formData.nome !== formData.nome.toUpperCase() ? "border-red-500" : ""}
                    />
                    {formData.nome && formData.nome !== formData.nome.toUpperCase() && (
                      <p className="text-xs text-red-600">⚠️ Digite em MAIÚSCULA</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unidade">Unidade de Medida *</Label>
                    <select
                      id="unidade"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md"
                      value={formData.unidade}
                      onChange={(e) =>
                        setFormData({ ...formData, unidade: e.target.value })
                      }
                    >
                      <option value="">Selecione...</option>
                      {unidades.map((un) => (
                        <option key={un} value={un}>
                          {un}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="custoUnitario">Custo Unitário (R$) *</Label>
                    <Input
                      id="custoUnitario"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.custoUnitario}
                      onChange={(e) =>
                        setFormData({ ...formData, custoUnitario: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="estoque">Estoque Inicial</Label>
                    <Input
                      id="estoque"
                      type="number"
                      step="0.01"
                      placeholder="0"
                      value={formData.estoque}
                      onChange={(e) =>
                        setFormData({ ...formData, estoque: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descricao">Descrição</Label>
                  <textarea
                    id="descricao"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md"
                    rows={2}
                    placeholder="Descrição do insumo"
                    value={formData.descricao}
                    onChange={(e) =>
                      setFormData({ ...formData, descricao: e.target.value })
                    }
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  Criar Insumo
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
                Total de Insumos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{insumos.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Próximo Código
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{proximoCodigo}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Custo Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                R$ {insumos.reduce((sum, i) => sum + (parseFloat(i.custoUnitario) * parseFloat(i.estoque) || 0), 0).toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Estoque Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                {insumos.reduce((sum, i) => sum + (parseFloat(i.estoque) || 0), 0).toFixed(1)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lista de Insumos */}
        {insumos.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600 text-center py-8">
                Nenhum insumo cadastrado. Clique em "Novo Insumo" para começar.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {insumos.map((insumo) => (
              <Card key={insumo.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-bold rounded">
                          {insumo.codigo}
                        </span>
                        <CardTitle className="text-lg">{insumo.nome}</CardTitle>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
                          {insumo.unidade}
                        </span>
                      </div>
                      <CardDescription className="mt-2">
                        {insumo.descricao}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600"
                        onClick={() => handleDelete(insumo.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">Custo Unitário</p>
                      <p className="text-lg font-semibold text-slate-900">
                        R$ {parseFloat(insumo.custoUnitario).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Estoque</p>
                      <p className="text-lg font-semibold text-slate-900">
                        {parseFloat(insumo.estoque).toFixed(2)} {insumo.unidade}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Valor Total</p>
                      <p className="text-lg font-semibold text-orange-600">
                        R$ {(parseFloat(insumo.custoUnitario) * parseFloat(insumo.estoque)).toFixed(2)}
                      </p>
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
