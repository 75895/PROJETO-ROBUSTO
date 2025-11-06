import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Download, TrendingUp, DollarSign, ShoppingCart } from "lucide-react";

export default function Relatorios() {
  const relatorios = [
    {
      icon: TrendingUp,
      title: "Vendas por Período",
      description: "Análise de vendas diárias, semanais e mensais",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: DollarSign,
      title: "Lucratividade",
      description: "Margem de lucro e análise de custos",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: ShoppingCart,
      title: "Produtos Mais Vendidos",
      description: "Ranking de pratos mais pedidos",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: BarChart3,
      title: "Análise de Estoque",
      description: "Movimentação e previsão de compras",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const handleGenerateReport = (reportType: string) => {
    alert(`Relatório de ${reportType} será gerado em breve!`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-8 h-8 text-blue-600" />
              Relatórios
            </h1>
            <p className="text-slate-600 mt-1">
              Análises detalhadas do seu restaurante
            </p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Exportar Dados
          </Button>
        </div>

        {/* Relatórios Disponíveis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatorios.map((relatorio, index) => {
            const Icon = relatorio.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{relatorio.title}</CardTitle>
                      <CardDescription className="mt-2">
                        {relatorio.description}
                      </CardDescription>
                    </div>
                    <div className={`p-3 rounded-lg ${relatorio.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => handleGenerateReport(relatorio.title)}
                  >
                    Gerar Relatório
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Resumo de Vendas */}
        <Card>
          <CardHeader>
            <CardTitle>Resumo de Vendas - Últimos 30 dias</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-slate-600">Total de Vendas</p>
                <p className="text-2xl font-bold text-blue-600">R$ 0,00</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-slate-600">Lucro Líquido</p>
                <p className="text-2xl font-bold text-green-600">R$ 0,00</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-slate-600">Pedidos Realizados</p>
                <p className="text-2xl font-bold text-purple-600">0</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-sm text-slate-600">Ticket Médio</p>
                <p className="text-2xl font-bold text-orange-600">R$ 0,00</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Informação */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Dica</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-blue-800">
            <p>
              Os relatórios serão gerados automaticamente conforme você registra vendas e movimentações de estoque no sistema. 
              Quanto mais dados você inserir, mais precisos e úteis serão os relatórios para tomar decisões sobre seu restaurante.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
