"use client";

import { useState } from "react";
import { Heart, User, Mail, Calendar, Weight, Target, TrendingDown, Settings, CreditCard, LogOut, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: "Maria Silva",
    email: "maria.silva@email.com",
    currentWeight: 78,
    goalWeight: 65,
    startWeight: 120,
    height: 165,
    surgeryDate: "2023-06-15",
    plan: "Avançado",
  });

  const progressPercentage = 
    ((userData.startWeight - userData.currentWeight) / 
    (userData.startWeight - userData.goalWeight)) * 100;

  const weightHistory = [
    { date: "Jan 2024", weight: 85 },
    { date: "Fev 2024", weight: 82 },
    { date: "Mar 2024", weight: 80 },
    { date: "Abr 2024", weight: 78 },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-teal-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                NutriBari
              </span>
            </Link>
            <Button asChild variant="ghost">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card className="border-2 border-teal-100">
              <CardHeader className="text-center">
                <div className="mx-auto w-24 h-24 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center mb-4">
                  <User className="w-12 h-12 text-white" />
                </div>
                <CardTitle className="text-2xl">{userData.name}</CardTitle>
                <CardDescription>{userData.email}</CardDescription>
                <Badge className="w-fit mx-auto mt-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white">
                  Plano {userData.plan}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
                  <Settings className="w-4 h-4 mr-2" />
                  Editar Perfil
                </Button>
                <Button variant="outline" className="w-full border-teal-200 hover:bg-teal-50">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Gerenciar Assinatura
                </Button>
                <Button variant="ghost" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sair
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border border-teal-100">
              <CardHeader>
                <CardTitle className="text-lg">Estatísticas Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">IMC Atual</span>
                  <span className="font-bold text-teal-700">28.6</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Dias desde cirurgia</span>
                  <span className="font-bold text-teal-700">305</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Receitas salvas</span>
                  <span className="font-bold text-teal-700">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Consultas realizadas</span>
                  <span className="font-bold text-teal-700">3</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Card */}
            <Card className="border-2 border-teal-100 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <TrendingDown className="w-6 h-6 text-teal-600" />
                  Progresso de Peso
                </CardTitle>
                <CardDescription>Acompanhe sua evolução</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-600 mb-1">Peso Inicial</p>
                    <p className="text-3xl font-bold text-teal-700">{userData.startWeight}kg</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-600 mb-1">Peso Atual</p>
                    <p className="text-3xl font-bold text-emerald-700">{userData.currentWeight}kg</p>
                  </div>
                  <div className="bg-gradient-to-br from-violet-50 to-purple-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-600 mb-1">Meta</p>
                    <p className="text-3xl font-bold text-violet-700">{userData.goalWeight}kg</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progresso até a meta</span>
                    <span className="font-semibold text-teal-700">{Math.round(progressPercentage)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                  <p className="text-sm text-gray-600 text-center">
                    Faltam {userData.currentWeight - userData.goalWeight}kg para atingir sua meta
                  </p>
                </div>

                <Button className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
                  <Target className="w-4 h-4 mr-2" />
                  Atualizar Peso
                </Button>
              </CardContent>
            </Card>

            {/* Weight History */}
            <Card className="border border-teal-100">
              <CardHeader>
                <CardTitle>Histórico de Peso</CardTitle>
                <CardDescription>Últimas medições registradas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {weightHistory.map((entry, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-teal-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-teal-600" />
                        <span className="font-medium text-gray-900">{entry.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Weight className="w-5 h-5 text-teal-600" />
                        <span className="font-bold text-teal-700">{entry.weight}kg</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Personal Info */}
            <Card className="border border-teal-100">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Informações Pessoais</CardTitle>
                    <CardDescription>Seus dados de saúde</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                    className="border-teal-200 hover:bg-teal-50"
                  >
                    {isEditing ? "Cancelar" : "Editar"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Nome Completo</Label>
                    <Input
                      value={userData.name}
                      disabled={!isEditing}
                      className="border-teal-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>E-mail</Label>
                    <Input
                      value={userData.email}
                      disabled={!isEditing}
                      className="border-teal-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Altura (cm)</Label>
                    <Input
                      value={userData.height}
                      disabled={!isEditing}
                      className="border-teal-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Data da Cirurgia</Label>
                    <Input
                      type="date"
                      value={userData.surgeryDate}
                      disabled={!isEditing}
                      className="border-teal-200"
                    />
                  </div>
                </div>
                {isEditing && (
                  <Button className="w-full mt-4 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
                    Salvar Alterações
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
