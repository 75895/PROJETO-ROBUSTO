import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import DashboardLayout from "@/components/DashboardLayout";
import { ChefHat, Package, ClipboardList, QrCode, TrendingUp, Users, ShoppingCart, Table2, Utensils, Package2 } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
    setLocation("/login");
    return null;
  }

  const features = [
    {
      icon: ShoppingCart,
      title: "PDV - Ponto de Venda",
      description: "Sistema de vendas para garçom com comanda e NFe",
      href: "/pdv",
      color: "bg-purple-100 text-purple-600",
      destaque: true,
    },
    {
      icon: Table2,
      title: "Mesas",
      description: "Gerenciamento de mesas do restaurante",
      href: "/mesas",
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      icon: ChefHat,
      title: "Fichas Técnicas",
      description: "Receitas com gramatura precisa e custos",
      href: "/fichas-tecnicas",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: Utensils,
      title: "Insumos (1001+)",
      description: "Ingredientes com validação MAIÚSCULA",
      href: "/insumos",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Package2,
      title: "Produtos (2001+)",
      description: "Pratos e bebidas para venda",
      href: "/produtos",
      color: "bg-amber-100 text-amber-600",
    },
    {
      icon: ClipboardList,
      title: "Inventário",
      description: "Contagem física e ajustes de estoque",
      href: "/inventario",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: QrCode,
      title: "Cardápio Digital",
      description: "Cardápios com QR codes por mesa",
      href: "/cardapios",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: TrendingUp,
      title: "Relatórios",
      description: "Análise de vendas e custos",
      href: "/relatorios",
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 dashboard-premium p-6 rounded-lg">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">
            Bem-vindo, {user?.name || "Usuário"}!
          </h1>
          <p className="text-slate-600">
            Gerencie seu restaurante com eficiência
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Insumos Cadastrados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">0</div>
              <p className="text-xs text-slate-500 mt-1">
                Códigos 1001+
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Produtos Cadastrados
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">0</div>
              <p className="text-xs text-slate-500 mt-1">
                Códigos 2001+
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">
                Fichas Técnicas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">0</div>
              <p className="text-xs text-slate-500 mt-1">
                Com gramatura precisa
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Features Grid */}
        <div>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Funcionalidades Principais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.href}
                  className={`hover:shadow-lg transition-all cursor-pointer ${
                    feature.destaque ? "border-2 border-purple-400 lg:col-span-2" : ""
                  }`}
                  onClick={() => setLocation(feature.href)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className={`${
                          feature.destaque ? "text-xl" : "text-lg"
                        }`}>
                          {feature.title}
                        </CardTitle>
                        <CardDescription>
                          {feature.description}
                        </CardDescription>
                      </div>
                      <div className={`p-3 rounded-lg ${feature.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className={`w-full ${
                        feature.destaque
                          ? "bg-purple-600 hover:bg-purple-700 text-white"
                          : ""
                      }`}
                      variant={feature.destaque ? "default" : "outline"}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLocation(feature.href);
                      }}
                    >
                      Acessar
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Info Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">
              Guia Rápido de Início
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-blue-800">
            <p>
              1. <strong>Configure suas mesas</strong> - Acesse Mesas e crie as mesas do seu restaurante
            </p>
            <p>
              2. <strong>Cadastre insumos (1001+)</strong> - Adicione ingredientes em MAIÚSCULA com custos unitários
            </p>
            <p>
              3. <strong>Crie produtos (2001+)</strong> - Defina pratos e bebidas com preços de venda
            </p>
            <p>
              4. <strong>Configure fichas técnicas</strong> - Defina gramatura precisa dos pratos com cálculo automático de custos
            </p>
            <p>
              5. <strong>Use o PDV</strong> - Abra mesas, lance comandas e feche com geração de NFe
            </p>
            <p>
              6. <strong>Acompanhe relatórios</strong> - Analise vendas, custos e margens de lucro
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
