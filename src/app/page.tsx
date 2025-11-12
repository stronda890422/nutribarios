"use client";

import { useState } from "react";
import { Heart, TrendingDown, Target, Sparkles, Check, User, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Simulação de login
  const [userName] = useState("Maria Silva");

  // Dados simulados do usuário
  const userProgress = {
    currentWeight: 78,
    goalWeight: 65,
    startWeight: 120,
    lastUpdate: "Hoje",
  };

  const progressPercentage = 
    ((userProgress.startWeight - userProgress.currentWeight) / 
    (userProgress.startWeight - userProgress.goalWeight)) * 100;

  const plans = [
    {
      name: "Essencial",
      price: "29,90",
      description: "Perfeito para começar sua jornada",
      features: [
        "Acesso a receitas básicas",
        "Dicas de alimentação",
        "Artigos sobre nutrição",
        "Comunidade de apoio",
      ],
      color: "from-teal-400 to-cyan-500",
      popular: false,
    },
    {
      name: "Avançado",
      price: "59,90",
      description: "Para quem busca resultados consistentes",
      features: [
        "Tudo do plano Essencial",
        "Plano alimentar personalizado",
        "Receitas exclusivas premium",
        "Calculadora de macros",
        "Suporte prioritário",
      ],
      color: "from-emerald-400 to-teal-500",
      popular: true,
    },
    {
      name: "VIP",
      price: "99,90",
      description: "Acompanhamento completo e exclusivo",
      features: [
        "Tudo do plano Avançado",
        "Acompanhamento nutricional",
        "Relatórios semanais detalhados",
        "Consultas mensais online",
        "Ajustes personalizados",
        "Grupo VIP exclusivo",
      ],
      color: "from-violet-400 to-purple-500",
      popular: false,
    },
  ];

  const freeContent = [
    {
      title: "Hidratação Pós-Bariátrica",
      description: "Aprenda a importância da hidratação adequada após a cirurgia",
      category: "Dica",
    },
    {
      title: "Receita: Omelete de Claras",
      description: "Receita leve e rica em proteínas para o café da manhã",
      category: "Receita",
    },
    {
      title: "Suplementação Essencial",
      description: "Guia completo sobre vitaminas e minerais necessários",
      category: "Artigo",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header/Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-teal-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                NutriBari
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-gray-700 hover:text-teal-600 transition-colors">
                Início
              </a>
              <a href="#plans" className="text-gray-700 hover:text-teal-600 transition-colors">
                Planos
              </a>
              <a href="#content" className="text-gray-700 hover:text-teal-600 transition-colors">
                Conteúdo
              </a>
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    Perfil
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setIsLoggedIn(false)}>
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
                  Entrar
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-teal-100">
              <a href="#home" className="block text-gray-700 hover:text-teal-600 transition-colors">
                Início
              </a>
              <a href="#plans" className="block text-gray-700 hover:text-teal-600 transition-colors">
                Planos
              </a>
              <a href="#content" className="block text-gray-700 hover:text-teal-600 transition-colors">
                Conteúdo
              </a>
              {isLoggedIn ? (
                <>
                  <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                    <User className="w-4 h-4" />
                    Perfil
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={() => setIsLoggedIn(false)}>
                    <LogOut className="w-4 h-4" />
                    Sair
                  </Button>
                </>
              ) : (
                <Button className="w-full bg-gradient-to-r from-teal-500 to-emerald-500">
                  Entrar
                </Button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Bem-vinda de volta, {userName}!
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Sua jornada de{" "}
            <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              bem-estar
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Acompanhe seu progresso, acesse receitas exclusivas e tenha suporte nutricional especializado
          </p>

          {/* Progress Card */}
          <Card className="max-w-2xl mx-auto mt-8 border-2 border-teal-100 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <TrendingDown className="w-6 h-6 text-teal-600" />
                Seu Progresso
              </CardTitle>
              <CardDescription>Última atualização: {userProgress.lastUpdate}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Peso Atual</p>
                  <p className="text-3xl font-bold text-teal-700">{userProgress.currentWeight}kg</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Meta</p>
                  <p className="text-3xl font-bold text-emerald-700">{userProgress.goalWeight}kg</p>
                </div>
                <div className="bg-gradient-to-br from-violet-50 to-purple-50 p-4 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Perdidos</p>
                  <p className="text-3xl font-bold text-violet-700">
                    {userProgress.startWeight - userProgress.currentWeight}kg
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progresso até a meta</span>
                  <span className="font-semibold text-teal-700">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
                  <Target className="w-4 h-4 mr-2" />
                  Atualizar Progresso
                </Button>
                <Button variant="outline" className="flex-1 border-teal-200 hover:bg-teal-50">
                  Ver Histórico
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="bg-white/50 backdrop-blur-sm py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Escolha seu plano ideal
            </h2>
            <p className="text-xl text-gray-600">
              Invista na sua saúde e bem-estar com nossos planos exclusivos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  plan.popular ? "border-2 border-emerald-400 shadow-xl" : "border border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                    Mais Popular
                  </div>
                )}
                
                <CardHeader className="space-y-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center`}>
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  
                  <div>
                    <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-gray-900">R$ {plan.price}</span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className={`w-5 h-5 bg-gradient-to-br ${plan.color} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 transition-opacity text-white font-semibold py-6`}
                  >
                    Assinar Agora
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Free Content Section */}
      <section id="content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Conteúdo Gratuito
          </h2>
          <p className="text-xl text-gray-600">
            Acesse dicas, receitas e artigos para sua jornada
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {freeContent.map((content, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer border border-teal-100">
              <CardHeader>
                <Badge className="w-fit mb-2 bg-teal-100 text-teal-700 hover:bg-teal-200">
                  {content.category}
                </Badge>
                <CardTitle className="text-xl">{content.title}</CardTitle>
                <CardDescription>{content.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" className="w-full text-teal-600 hover:text-teal-700 hover:bg-teal-50">
                  Ler mais →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">NutriBari</span>
              </div>
              <p className="text-teal-100">
                Sua jornada de bem-estar pós-bariátrica começa aqui.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Plataforma</h3>
              <ul className="space-y-2 text-teal-100">
                <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Planos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Conteúdo</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2 text-teal-100">
                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-teal-100">
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-teal-500 mt-8 pt-8 text-center text-teal-100">
            <p>© 2024 NutriBari. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
