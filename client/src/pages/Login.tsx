import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, LogIn } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

export default function Login() {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated && !loading) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <p className="text-slate-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: "url('/login-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay com gradiente premium */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-900/70 to-amber-900/60"></div>

      {/* Conteúdo */}
      <div className="relative z-10 w-full max-w-md px-4">
        {/* Card de Login */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-12 animate-in fade-in zoom-in duration-500">
          {/* Logo e Título */}
          <div className="text-center mb-12">
            <div className="mb-8 flex justify-center">
              <img
                src="/logo.png"
                alt="SILVESS"
                className="h-40 w-auto drop-shadow-lg hover:drop-shadow-xl transition-all"
              />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-wide">
              SILVESS
            </h1>
            <p className="text-sm text-slate-600 uppercase tracking-widest font-semibold">
              Sistema de Gestão de Restaurantes
            </p>
          </div>

          {/* Formulário */}
          <form className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-semibold text-slate-700"
              >
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                className="h-12 px-4 border-2 border-slate-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all bg-white/50"
              />
            </div>

            {/* Senha */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-semibold text-slate-700"
              >
                Senha
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="h-12 px-4 border-2 border-slate-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition-all bg-white/50"
              />
            </div>

            {/* Lembrar-me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="w-5 h-5 rounded border-slate-300 cursor-pointer accent-blue-600"
              />
              <label
                htmlFor="remember"
                className="text-sm text-slate-600 cursor-pointer font-medium"
              >
                Lembrar-me
              </label>
            </div>

            {/* Botão de Login OAuth */}
            <Button
              onClick={() => {
                window.location.href = getLoginUrl();
              }}
              className="w-full h-12 bg-gradient-to-r from-blue-700 to-blue-900 hover:from-blue-800 hover:to-blue-950 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Entrar
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-600">
              Primeira vez?{" "}
              <a
                href="#"
                className="font-semibold text-blue-700 hover:text-blue-900 transition-colors"
              >
                Solicite acesso
              </a>
            </p>
          </div>
        </div>

        {/* Rodapé */}
        <div className="mt-8 text-center text-white/70 text-xs">
          <p>© 2025 SILVESS. Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  );
}
