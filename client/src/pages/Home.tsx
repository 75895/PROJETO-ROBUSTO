import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChefHat, Package, ClipboardList, QrCode, TrendingUp, Shield, Zap, BarChart3 } from "lucide-react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600">Carregando...</p>
        </div>
      </div>
    );
  }

  const features = [
    {
      icon: ChefHat,
      title: "Fichas Técnicas",
      description: "Gerencie receitas com cálculo automático de custos e margens de lucro",
    },
    {
      icon: Package,
      title: "Controle de Estoque",
      description: "Acompanhe ingredientes em tempo real com alertas de estoque mínimo",
    },
    {
      icon: ClipboardList,
      title: "Inventário Inteligente",
      description: "Contagem física com ajuste automático de divergências",
    },
    {
      icon: QrCode,
      title: "Cardápio Digital",
      description: "Cardápios com QR codes únicos por mesa para clientes",
    },
    {
      icon: BarChart3,
      title: "Relatórios Detalhados",
      description: "Análise de vendas, custos e lucratividade em tempo real",
    },
    {
      icon: Shield,
      title: "Segurança Profissional",
      description: "Autenticação segura e controle de acesso por usuário",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Rápido e Intuitivo",
      description: "Interface moderna que qualquer pessoa consegue usar benignamente",
    },
    {
      icon: TrendingUp,
      title: "Aumenta Lucro",
      description: "Controle de custos e preços ajuda a aumentar sua margem de lucro",
    },
    {
      icon: Package,
      title: "Reduz Desperdício",
      description: "Inventário preciso reduz perdas e otimiza compras",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="SILVESS" className="h-12 w-auto" />
          </div>
          <div className="flex gap-2">
            {isAuthenticated && (
              <Button
                onClick={() => setLocation("/dashboard")}
                variant="outline"
                className="text-slate-900"
              >
                Dashboard
              </Button>
            )}
            {!isAuthenticated && (
              <Button
                onClick={() => {
                  window.location.href = getLoginUrl();
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Entrar
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo Grande */}
          <div className="flex justify-center mb-8">
            <img src="/logo.png" alt="SILVESS" className="h-48 w-auto drop-shadow-lg" />
          </div>

          {/* Título e Descrição */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              Gerencie seu Restaurante com Eficiência
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              SILVESS é o sistema completo para gestão de restaurantes. Controle estoque, fichas técnicas, inventário e cardápios digitais em um único lugar.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={() => {
                window.location.href = getLoginUrl();
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg h-auto"
            >
              Começar Agora
            </Button>
            <Button
              variant="outline"
              className="px-8 py-6 text-lg h-auto"
            >
              Saiba Mais
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Funcionalidades Principais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                        <CardDescription className="mt-2">
                          {feature.description}
                        </CardDescription>
                      </div>
                      <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Por Que Escolher SILVESS?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-green-100 text-green-600 rounded-full">
                      <Icon className="w-8 h-8" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold text-white">
            Pronto para Transformar Seu Restaurante?
          </h2>
          <p className="text-xl text-blue-100">
            Comece agora e veja a diferença na gestão do seu negócio
          </p>
          <Button
            onClick={() => {
              window.location.href = getLoginUrl();
            }}
            className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg h-auto font-bold"
          >
            Entrar no Sistema
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-white font-semibold mb-4">SILVESS</h4>
            <p className="text-sm">
              Sistema profissional de gestão para restaurantes
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Produto</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Funcionalidades</a></li>
              <li><a href="#" className="hover:text-white transition">Preços</a></li>
              <li><a href="#" className="hover:text-white transition">Documentação</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Documentação</a></li>
              <li><a href="#" className="hover:text-white transition">Contato</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition">Termos</a></li>
              <li><a href="#" className="hover:text-white transition">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>© 2025 SILVESS. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
