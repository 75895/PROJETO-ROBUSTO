import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Package, Trash2, Edit2, Eye } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function Produtos() {
  const [open, setOpen] = useState(false);
  const [produtos, setProdutos] = useState<any[]>([]);
  const [proximoCodigo, setProximoCodigo] = useState(2001);
  const [formData, setFormData] = useState({
    codigo: "",
    nome: "",
    categoria: "",
    preco: "",
    descricao: "",
  });

  useEffect(() => {
    // Calcular próximo código disponível
    if (produtos.length > 0) {
      const maxCodigo = Math.max(...produtos.map(p => parseInt(p.codigo)));
      setProximoCodigo(maxCodigo + 1);
    } else {
      setProximoCodigo(2001);
    }
  }, [produtos]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nome || !formData.categoria || !formData.preco) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }

    const novoProduto = {
      id: Date.now(),
      codigo: proximoCodigo.toString(),
      nome: formData.nome,
      categoria: formData.categoria,
      preco: formData.preco,
      descricao: formData.descricao,
      dataCriacao: new Date().toLocaleDateString("pt-BR"),
    };

    setProdutos([...produtos, novoProduto]);
    toast.success(`Produto criado com código ${proximoCodigo}`);
    setOpen(false);
    setFormData({
      codigo: "",
      nome: "",
      categoria: "",
      preco: "",
      descricao: "",
    });
  };

  const handleDelete = (id: number) => {
    setProdutos(produtos.filter(p => p.id !== id));
    toast.success("Produto removido");
  };

  const categorias = [
    "Prato Principal",
    "Entrada",
    "Acompanhamento",
    "Sobremesa",
    "Bebida",
    "Bebida Alcoólica",
    "Café",
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-8 h-8 text-green-600" />
              Produtos
            </h1>
            <p className="text-slate-600 mt-1">
              Gerencie os pratos e bebidas do seu restaurante (Códigos 2001+)
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-green-600 hover:bg-green-700 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Novo Produto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Criar Novo Produto</DialogTitle>
                <DialogDescription>
                  Código automático: <strong className="text-green-600">{proximoCodigo}</strong>
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome do Produto *</Label>
                    <Input
                      id="nome"
                      placeholder="Ex: Bife à Parmesana"
                      value={formData.nome}
                      onChange={(e) =>
                        setFormData({ ...formData, nome: e.target.value })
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
                    placeholder="Descrição do produto"
                    value={formData.descricao}
                    onChange={(e) =>
                      setFormData({ ...formData, descricao: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preco">Preço de Venda (R$) *</Label>
                  <Input
                    id="preco"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.preco}
                    onChange={(e) =>
                      setFormData({ ...formData, preco: e.target.value })
                    }
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Criar Produto
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Total de Produtos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{produtos.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Próximo Código
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{proximoCodigo}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Valor Total
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">
                R$ {produtos.reduce((sum, p) => sum + (parseFloat(p.preco) || 0), 0).toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lista de Produtos */}
        {produtos.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-slate-600 text-center py-8">
                Nenhum produto cadastrado. Clique em "Novo Produto" para começar.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {produtos.map((produto) => (
              <Card key={produto.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-bold rounded">
                          {produto.codigo}
                        </span>
                        <CardTitle className="text-lg">{produto.nome}</CardTitle>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                          {produto.categoria}
                        </span>
                      </div>
                      <CardDescription className="mt-2">
                        {produto.descricao}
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
                        onClick={() => handleDelete(produto.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-slate-500">
                      Criado em: {produto.dataCriacao}
                    </p>
                    <p className="text-xl font-bold text-green-600">
                      R$ {parseFloat(produto.preco).toFixed(2)}
                    </p>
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
