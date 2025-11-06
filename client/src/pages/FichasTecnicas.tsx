import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, ChefHat, Trash2, Edit2, Eye, AlertCircle, Weight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Ingrediente {
  id: string;
  nome: string;
  gramatura: number;
  custoUnitario: number;
}

interface FichaTecnica {
  id: number;
  nomePrato: string;
  categoria: string;
  descricao: string;
  porcoes: number;
  gramaturaTotal: number;
  gramatuaPorPorcao: number;
  tempoPrep: number;
  modoPrep: string;
  precoVenda: number;
  custoTotal: number;
  margem: number;
  ingredientes: Ingrediente[];
  dataCriacao: string;
}

export default function FichasTecnicas() {
  const [open, setOpen] = useState(false);
  const [fichas, setFichas] = useState<FichaTecnica[]>([]);
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [formData, setFormData] = useState({
    nomePrato: "",
    categoria: "",
    descricao: "",
    porcoes: "1",
    tempoPrep: "",
    modoPrep: "",
    precoVenda: "",
  });

  const handleAdicionarIngrediente = () => {
    setIngredientes([
      ...ingredientes,
      {
        id: Date.now().toString(),
        nome: "",
        gramatura: 0,
        custoUnitario: 0,
      },
    ]);
  };

  const handleRemoverIngrediente = (id: string) => {
    setIngredientes(ingredientes.filter(i => i.id !== id));
  };

  const handleAtualizarIngrediente = (id: string, field: string, value: any) => {
    setIngredientes(
      ingredientes.map(i =>
        i.id === id ? { ...i, [field]: value } : i
      )
    );
  };

  const calcularGramatura = () => {
    return ingredientes.reduce((sum, ing) => sum + ing.gramatura, 0);
  };

  const calcularCusto = () => {
    return ingredientes.reduce((sum, ing) => sum + (ing.gramatura * ing.custoUnitario / 1000), 0);
  };

  const gramaturaTotal = calcularGramatura();
  const gramatuaPorPorcao = gramaturaTotal / (parseInt(formData.porcoes) || 1);
  const custoTotal = calcularCusto();
  const margem = ((parseFloat(formData.precoVenda) || 0) - custoTotal) / (parseFloat(formData.precoVenda) || 1) * 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nomePrato || !formData.categoria || !formData.precoVenda) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    if (ingredientes.length === 0) {
      toast.error("Adicione pelo menos um ingrediente");
      return;
    }

    if (gramaturaTotal === 0) {
      toast.error("A gramatura total não pode ser zero");
      return;
    }

    const novaFicha: FichaTecnica = {
      id: Date.now(),
      nomePrato: formData.nomePrato,
      categoria: formData.categoria,
      descricao: formData.descricao,
      porcoes: parseInt(formData.porcoes) || 1,
      gramaturaTotal,
      gramatuaPorPorcao,
      tempoPrep: parseInt(formData.tempoPrep) || 0,
      modoPrep: formData.modoPrep,
      precoVenda: parseFloat(formData.precoVenda),
      custoTotal,
      margem,
      ingredientes,
      dataCriacao: new Date().toLocaleDateString("pt-BR"),
    };

    setFichas([...fichas, novaFicha]);
    toast.success("Ficha técnica criada com sucesso!");
    setOpen(false);
    setFormData({
      nomePrato: "",
      categoria: "",
      descricao: "",
      porcoes: "1",
      tempoPrep: "",
      modoPrep: "",
      precoVenda: "",
    });
    setIngredientes([]);
  };

  const categorias = [
    "Entrada",
    "Prato Principal",
    "Acompanhamento",
    "Sobremesa",
    "Bebida",
  ];

  const handleDelete = (id: number) => {
    setFichas(fichas.filter(f => f.id !== id));
    toast.success("Ficha técnica removida");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <ChefHat className="w-8 h-8 text-orange-600" />
              Fichas Técnicas
            </h1>
            <p className="text-slate-600 mt-1">
              Gerencie receitas com gramatura precisa e cálculo automático de custos
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-600 hover:bg-orange-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Nova Ficha Técnica
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Criar Nova Ficha Técnica</DialogTitle>
                <DialogDescription>
                  Defina o prato, ingredientes com gramatura precisa e custos
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Informações Básicas */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-900">Informações Básicas</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nomePrato">Nome do Prato *</Label>
                      <Input
                        id="nomePrato"
                        placeholder="Ex: Bife à Parmesana"
                        value={formData.nomePrato}
                        onChange={(e) =>
                          setFormData({ ...formData, nomePrato: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="categoria">Categoria *</Label>
                      <select
                        id="categoria"
                        className="w-full px-3 py-2 border border-slate-300 rounded-md"
                        value={formData.categoria}
                        onChange={(e) =>
                          setFormData({ ...formData, categoria: e.target.value })
                        }
                      >
                        <option value="">Selecione...</option>
                        {categorias.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="descricao">Descrição</Label>
                    <textarea
                      id="descricao"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md"
                      rows={2}
                      placeholder="Descrição do prato"
                      value={formData.descricao}
                      onChange={(e) =>
                        setFormData({ ...formData, descricao: e.target.value })
                      }
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="porcoes">Porções *</Label>
                      <Input
                        id="porcoes"
                        type="number"
                        min="1"
                        value={formData.porcoes}
                        onChange={(e) =>
                          setFormData({ ...formData, porcoes: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tempoPrep">Tempo Preparo (min)</Label>
                      <Input
                        id="tempoPrep"
                        type="number"
                        min="0"
                        placeholder="0"
                        value={formData.tempoPrep}
                        onChange={(e) =>
                          setFormData({ ...formData, tempoPrep: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="precoVenda">Preço Venda (R$) *</Label>
                      <Input
                        id="precoVenda"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.precoVenda}
                        onChange={(e) =>
                          setFormData({ ...formData, precoVenda: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Ingredientes com Gramatura */}
                <div className="space-y-4 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <Weight className="w-5 h-5" />
                      Ingredientes (com Gramatura)
                    </h3>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleAdicionarIngrediente}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Adicionar
                    </Button>
                  </div>

                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {ingredientes.map((ing) => (
                      <div key={ing.id} className="grid grid-cols-5 gap-2 p-3 bg-slate-50 rounded">
                        <Input
                          placeholder="Nome do ingrediente"
                          value={ing.nome}
                          onChange={(e) =>
                            handleAtualizarIngrediente(ing.id, "nome", e.target.value)
                          }
                        />
                        <div className="flex items-center gap-1">
                          <Input
                            type="number"
                            step="0.1"
                            placeholder="Grama"
                            value={ing.gramatura || ""}
                            onChange={(e) =>
                              handleAtualizarIngrediente(ing.id, "gramatura", parseFloat(e.target.value) || 0)
                            }
                          />
                          <span className="text-xs text-slate-600 whitespace-nowrap">g</span>
                        </div>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="Custo/kg"
                          value={ing.custoUnitario || ""}
                          onChange={(e) =>
                            handleAtualizarIngrediente(ing.id, "custoUnitario", parseFloat(e.target.value) || 0)
                          }
                        />
                        <div className="text-sm font-semibold text-slate-900 flex items-center">
                          R$ {((ing.gramatura * ing.custoUnitario) / 1000).toFixed(2)}
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoverIngrediente(ing.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  {ingredientes.length === 0 && (
                    <p className="text-sm text-slate-500 text-center py-4">
                      Clique em "Adicionar" para incluir ingredientes
                    </p>
                  )}
                </div>

                {/* Resumo de Gramatura */}
                {ingredientes.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-blue-900">Resumo de Gramatura</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-blue-700">Gramatura Total</p>
                        <p className="text-lg font-bold text-blue-900">{gramaturaTotal.toFixed(1)} g</p>
                      </div>
                      <div>
                        <p className="text-blue-700">Por Porção</p>
                        <p className="text-lg font-bold text-blue-900">{gramatuaPorPorcao.toFixed(1)} g</p>
                      </div>
                      <div>
                        <p className="text-blue-700">Custo Total</p>
                        <p className="text-lg font-bold text-blue-900">R$ {custoTotal.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modo de Preparo */}
                <div className="space-y-2 border-t pt-4">
                  <Label htmlFor="modoPrep">Modo de Preparo</Label>
                  <textarea
                    id="modoPrep"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md"
                    rows={3}
                    placeholder="Descreva o passo a passo do preparo..."
                    value={formData.modoPrep}
                    onChange={(e) =>
                      setFormData({ ...formData, modoPrep: e.target.value })
                    }
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  Salvar Ficha Técnica
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Lista de Fichas */}
        {fichas.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600 text-center py-8">
                Nenhuma ficha técnica cadastrada. Clique em "Nova Ficha Técnica" para começar.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {fichas.map((ficha) => (
              <Card key={ficha.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{ficha.nomePrato}</CardTitle>
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full font-medium">
                          {ficha.categoria}
                        </span>
                      </div>
                      <CardDescription className="mt-2">
                        {ficha.descricao}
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
                        onClick={() => handleDelete(ficha.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Gramatura em Destaque */}
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-3">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-amber-700 font-semibold">GRAMATURA TOTAL</p>
                        <p className="text-2xl font-bold text-amber-900">{ficha.gramaturaTotal.toFixed(1)} g</p>
                      </div>
                      <div>
                        <p className="text-xs text-amber-700 font-semibold">POR PORÇÃO</p>
                        <p className="text-2xl font-bold text-amber-900">{ficha.gramatuaPorPorcao.toFixed(1)} g</p>
                      </div>
                      <div>
                        <p className="text-xs text-amber-700 font-semibold">{ficha.porcoes} PORÇÃO(ÕES)</p>
                        <p className="text-lg font-semibold text-amber-900">Definido</p>
                      </div>
                    </div>
                  </div>

                  {/* Dados Financeiros */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-slate-600">Tempo Preparo</p>
                      <p className="font-semibold">{ficha.tempoPrep} min</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Custo Total</p>
                      <p className="font-semibold text-red-600">
                        R$ {ficha.custoTotal.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Preço Venda</p>
                      <p className="font-semibold text-green-600">
                        R$ {ficha.precoVenda.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Margem</p>
                      <p className={`font-semibold ${ficha.margem > 0 ? "text-green-600" : "text-red-600"}`}>
                        {ficha.margem.toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  {/* Ingredientes */}
                  <div className="border-t pt-3">
                    <p className="text-sm font-semibold text-slate-900 mb-2">Ingredientes:</p>
                    <div className="space-y-1 text-sm">
                      {ficha.ingredientes.map((ing) => (
                        <p key={ing.id} className="text-slate-600">
                          • {ing.nome}: <strong>{ing.gramatura}g</strong> (R$ {((ing.gramatura * ing.custoUnitario) / 1000).toFixed(2)})
                        </p>
                      ))}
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
