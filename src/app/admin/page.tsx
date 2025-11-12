"use client";

import { useState } from "react";
import { Heart, Users, DollarSign, TrendingUp, Activity, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState("");

  // Dados simulados
  const stats = {
    totalUsers: 1247,
    activeSubscriptions: 892,
    monthlyRevenue: 45678.90,
    growthRate: 12.5,
  };

  const recentSubscriptions = [
    { id: 1, name: "Maria Silva", plan: "Avançado", status: "active", date: "2024-04-20", value: 59.90 },
    { id: 2, name: "João Santos", plan: "VIP", status: "active", date: "2024-04-19", value: 99.90 },
    { id: 3, name: "Ana Costa", plan: "Essencial", status: "pending", date: "2024-04-19", value: 29.90 },
    { id: 4, name: "Pedro Lima", plan: "Avançado", status: "active", date: "2024-04-18", value: 59.90 },
    { id: 5, name: "Carla Souza", plan: "VIP", status: "active", date: "2024-04-18", value: 99.90 },
    { id: 6, name: "Lucas Oliveira", plan: "Essencial", status: "cancelled", date: "2024-04-17", value: 29.90 },
  ];

  const planDistribution = [
    { plan: "Essencial", count: 324, percentage: 36 },
    { plan: "Avançado", count: 412, percentage: 46 },
    { plan: "VIP", count: 156, percentage: 18 },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      active: "bg-emerald-100 text-emerald-700",
      pending: "bg-amber-100 text-amber-700",
      cancelled: "bg-red-100 text-red-700",
    };
    const labels = {
      active: "Ativa",
      pending: "Pendente",
      cancelled: "Cancelada",
    };
    return (
      <Badge className={styles[status as keyof typeof styles]}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  const filteredSubscriptions = recentSubscriptions.filter(sub =>
    sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sub.plan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                NutriBari Admin
              </span>
            </div>
            <Button asChild variant="ghost">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar ao site
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Administrativo</h1>
          <p className="text-gray-600">Visão geral das assinaturas e usuários</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-teal-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
              <Users className="w-4 h-4 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{stats.totalUsers}</div>
              <p className="text-xs text-gray-600 mt-1">Usuários cadastrados</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-emerald-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Assinaturas Ativas</CardTitle>
              <Activity className="w-4 h-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{stats.activeSubscriptions}</div>
              <p className="text-xs text-gray-600 mt-1">Planos ativos</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-violet-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
              <DollarSign className="w-4 h-4 text-violet-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                R$ {stats.monthlyRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-gray-600 mt-1">Receita recorrente</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-100">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Crescimento</CardTitle>
              <TrendingUp className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">+{stats.growthRate}%</div>
              <p className="text-xs text-gray-600 mt-1">vs. mês anterior</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Subscriptions */}
          <div className="lg:col-span-2">
            <Card className="border border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Assinaturas Recentes</CardTitle>
                    <CardDescription>Últimas transações registradas</CardDescription>
                  </div>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Buscar..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredSubscriptions.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{sub.name}</p>
                        <p className="text-sm text-gray-600">Plano {sub.plan}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-bold text-gray-900">R$ {sub.value.toFixed(2)}</p>
                          <p className="text-xs text-gray-500">{sub.date}</p>
                        </div>
                        {getStatusBadge(sub.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Plan Distribution */}
          <div>
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle>Distribuição de Planos</CardTitle>
                <CardDescription>Assinaturas por tipo</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {planDistribution.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-900">{item.plan}</span>
                      <span className="text-gray-600">{item.count} usuários</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-teal-500 to-emerald-500 h-2 rounded-full transition-all"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500">{item.percentage}% do total</p>
                  </div>
                ))}

                <div className="pt-4 border-t border-gray-200">
                  <Button className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
                    Ver Relatório Completo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
