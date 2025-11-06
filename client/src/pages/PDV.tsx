import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, ShoppingCart, Printer, CreditCard, Trash2, X, DollarSign, Users, AlertCircle } from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";

interface Item {
  id: number;
  codigo: string;
  nome: string;
  categoria: string;
  preco: number;
  quantidade: number;
}

interface Comanda {
  numero: string;
  abertura: string;
  pessoas: number;
}

export default function PDV() {
  const [comanda, setComanda] = useState<Comanda | null>(null);
  const [itens, setItens] = useState<Item[]>([]);
  const [formaPagamento, setFormaPagamento] = useState("dinheiro");
  const [desconto, setDesconto] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [numeroMesa, setNumeroMesa] = useState("");
  const [pessoasCount, setPessoasCount] = useState("1");

  // Produtos de exemplo
  const produtos = [
    { id: 1, codigo: "2001", nome: "Bife à Parmesana", categoria: "Prato Principal", preco: 45.90 },
    { id: 2, codigo: "2002", nome: "Frango à Milanesa", categoria: "Prato Principal", preco: 38.50 },
    { id: 3, codigo: "2003", nome: "Salmão Grelhado", categoria: "Prato Principal", preco: 62.00 },
    { id: 4, codigo: "2004", nome: "Refrigerante", categoria: "Bebida", preco: 8.50 },
    { id: 5, codigo: "2005", nome: "Cerveja", categoria: "Bebida Alcoólica", preco: 12.00 },
    { id: 6, codigo: "2006", nome: "Sobremesa Chocolate", categoria: "Sobremesa", preco: 18.90 },
  ];

  // Calcular subtotal, desconto e total usando useMemo
  const { subtotal, descontoValor, total } = useMemo(() => {
    const sub = itens.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    const desc = (sub * desconto) / 100;
    const tot = sub - desc;
    return { subtotal: sub, descontoValor: desc, total: tot };
  }, [itens, desconto]);

  const handleAbrirMesa = () => {
    if (!numeroMesa) {
      toast.error("Digite o número da mesa");
      return;
    }

    setComanda({
      numero: numeroMesa,
      abertura: new Date().toLocaleTimeString("pt-BR"),
      pessoas: parseInt(pessoasCount) || 1,
    });
    setItens([]);
    setDesconto(0);
    setOpenDialog(false);
    setNumeroMesa("");
    setPessoasCount("1");
    toast.success(`Mesa ${numeroMesa} aberta!`);
  };

  const handleAdicionarItem = (produto: any) => {
    setItens((prevItens) => {
      const itemExistente = prevItens.find(i => i.id === produto.id);
      
      if (itemExistente) {
        return prevItens.map(i =>
          i.id === produto.id
            ? { ...i, quantidade: i.quantidade + 1 }
            : i
        );
      } else {
        return [...prevItens, { ...produto, quantidade: 1 }];
      }
    });
    toast.success(`${produto.nome} adicionado`);
  };

  const handleRemoverItem = (id: number) => {
    setItens((prevItens) => prevItens.filter(i => i.id !== id));
  };

  const handleAlterarQuantidade = (id: number, quantidade: number) => {
    if (quantidade <= 0) {
      handleRemoverItem(id);
    } else {
      setItens((prevItens) =>
        prevItens.map(i =>
          i.id === id ? { ...i, quantidade } : i
        )
      );
    }
  };

  const handleFecharMesa = () => {
    if (!comanda) {
      toast.error("Nenhuma mesa aberta");
      return;
    }

    if (itens.length === 0) {
      toast.error("Adicione itens à comanda");
      return;
    }

    // Gerar NFe simulada
    const nfe = {
      numero: Math.floor(Math.random() * 1000000),
      mesa: comanda.numero,
      pessoas: comanda.pessoas,
      itens: itens,
      subtotal: subtotal,
      desconto: descontoValor,
      total: total,
      formaPagamento: formaPagamento,
      data: new Date().toLocaleString("pt-BR"),
    };

    console.log("NFe Gerada:", nfe);
    toast.success("Gerando NFe e fechando mesa...");
    
    setTimeout(() => {
      toast.success("Mesa fechada com sucesso!");
      setComanda(null);
      setItens([]);
      setDesconto(0);
      setFormaPagamento("dinheiro");
    }, 1000);
  };

  const handleImprimirComanda = () => {
    if (itens.length === 0) {
      toast.error("Nenhum item para imprimir");
      return;
    }
    toast.success("Enviando comanda para impressão...");
    
    // Simular impressão
    const comandaTexto = `
=== COMANDA ===
Mesa: ${comanda?.numero}
Pessoas: ${comanda?.pessoas}
Hora: ${comanda?.abertura}

ITENS:
${itens.map(i => `${i.quantidade}x ${i.nome} - R$ ${(i.preco * i.quantidade).toFixed(2)}`).join("\n")}

TOTAL: R$ ${total.toFixed(2)}
    `;
    console.log(comandaTexto);
  };

  if (!comanda) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
                <ShoppingCart className="w-8 h-8 text-purple-600" />
                Ponto de Venda (PDV)
              </h1>
              <p className="text-slate-600 mt-1">
                Sistema de vendas profissional para garçom
              </p>
            </div>
          </div>

          <div className="flex justify-center py-12">
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700 px-8 py-6 text-lg h-auto">
                  <Plus className="w-5 h-5 mr-2" />
                  Abrir Nova Mesa
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Abrir Nova Mesa</DialogTitle>
                  <DialogDescription>
                    Digite o número da mesa e quantas pessoas
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="mesa">Número da Mesa *</Label>
                    <Input
                      id="mesa"
                      type="number"
                      placeholder="Ex: 1, 2, 3..."
                      value={numeroMesa}
                      onChange={(e) => setNumeroMesa(e.target.value)}
                      autoFocus
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pessoas">Número de Pessoas</Label>
                    <Input
                      id="pessoas"
                      type="number"
                      min="1"
                      value={pessoasCount}
                      onChange={(e) => setPessoasCount(e.target.value)}
                    />
                  </div>
                  <Button
                    onClick={handleAbrirMesa}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                  >
                    Abrir Mesa
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna Esquerda - Produtos */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Produtos Disponíveis</h2>
            <Button
              variant="outline"
              onClick={() => {
                setComanda(null);
                setItens([]);
              }}
            >
              <X className="w-4 h-4 mr-2" />
              Fechar Mesa
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {produtos.map((produto) => (
              <Card
                key={produto.id}
                className="hover:shadow-lg transition-all cursor-pointer hover:border-purple-300"
                onClick={() => handleAdicionarItem(produto)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-sm">{produto.nome}</CardTitle>
                      <CardDescription className="text-xs">
                        {produto.categoria}
                      </CardDescription>
                    </div>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded">
                      {produto.codigo}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold text-purple-600">
                    R$ {produto.preco.toFixed(2)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Coluna Direita - Comanda */}
        <div className="space-y-4">
          {/* Info da Mesa */}
          <Card className="border-2 border-purple-200 bg-purple-50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Mesa {comanda.numero}</CardTitle>
              <CardDescription>
                Aberta às {comanda.abertura}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-600" />
                <Input
                  type="number"
                  min="1"
                  value={comanda.pessoas}
                  onChange={(e) =>
                    setComanda({ ...comanda, pessoas: parseInt(e.target.value) })
                  }
                  className="w-20"
                />
                <span className="text-sm text-slate-600">pessoas</span>
              </div>
            </CardContent>
          </Card>

          {/* Itens da Comanda */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Itens ({itens.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-64 overflow-y-auto">
              {itens.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-4">
                  Clique nos produtos para adicionar
                </p>
              ) : (
                itens.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{item.nome}</p>
                      <p className="text-xs text-slate-500">
                        R$ {item.preco.toFixed(2)} x {item.quantidade} = R$ {(item.preco * item.quantidade).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={item.quantidade}
                        onChange={(e) =>
                          handleAlterarQuantidade(item.id, parseInt(e.target.value))
                        }
                        className="w-12 h-8 text-center text-sm"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoverItem(item.id)}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Totais */}
          <Card className="border-2 border-slate-200">
            <CardContent className="pt-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal:</span>
                <span className="font-semibold text-lg text-purple-600">R$ {subtotal.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-2">
                <Label className="text-sm text-slate-600">Desconto (%):</Label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={desconto}
                  onChange={(e) => setDesconto(parseFloat(e.target.value) || 0)}
                  className="w-20 h-8 text-sm"
                />
              </div>

              {desconto > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Desconto:</span>
                  <span>-R$ {descontoValor.toFixed(2)}</span>
                </div>
              )}

              <div className="border-t pt-3 flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-purple-600">R$ {total.toFixed(2)}</span>
              </div>

              <div className="space-y-2">
                <Label className="text-sm text-slate-600">Forma de Pagamento:</Label>
                <select
                  value={formaPagamento}
                  onChange={(e) => setFormaPagamento(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                >
                  <option value="dinheiro">Dinheiro</option>
                  <option value="debito">Débito</option>
                  <option value="credito">Crédito</option>
                  <option value="pix">PIX</option>
                </select>
              </div>

              {/* Alerta de NFe */}
              <div className="bg-blue-50 border border-blue-200 rounded p-2 flex gap-2 text-xs">
                <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-blue-700">NFe será gerada ao fechar a mesa</span>
              </div>
            </CardContent>
          </Card>

          {/* Botões de Ação */}
          <div className="space-y-2">
            <Button
              onClick={handleImprimirComanda}
              variant="outline"
              className="w-full flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Imprimir Comanda
            </Button>

            <Button
              onClick={handleFecharMesa}
              className="w-full bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              Fechar e Gerar NFe
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
