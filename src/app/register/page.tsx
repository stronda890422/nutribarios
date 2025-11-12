"use client";

import { useState } from "react";
import { Heart, Mail, Lock, User, ArrowRight, Calendar, Weight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    weight: "",
    height: "",
    surgeryDate: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulação de cadastro
    setTimeout(() => {
      setIsLoading(false);
      window.location.href = "/login";
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl space-y-8">
        {/* Logo */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              NutriBari
            </span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Comece sua jornada</h1>
          <p className="text-gray-600">Crie sua conta e transforme sua vida</p>
        </div>

        {/* Register Card */}
        <Card className="border-2 border-teal-100 shadow-xl">
          <CardHeader>
            <CardTitle>Criar nova conta</CardTitle>
            <CardDescription>Preencha seus dados para começar</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Dados pessoais */}
              <div className="space-y-2">
                <Label htmlFor="name">Nome completo</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Maria Silva"
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-10 border-teal-200 focus:border-teal-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-10 border-teal-200 focus:border-teal-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 border-teal-200 focus:border-teal-400"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10 border-teal-200 focus:border-teal-400"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Dados de saúde */}
              <div className="pt-4 border-t border-teal-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Dados de saúde</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Peso atual (kg)</Label>
                    <div className="relative">
                      <Weight className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="weight"
                        name="weight"
                        type="number"
                        placeholder="78"
                        value={formData.weight}
                        onChange={handleChange}
                        className="pl-10 border-teal-200 focus:border-teal-400"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input
                      id="height"
                      name="height"
                      type="number"
                      placeholder="165"
                      value={formData.height}
                      onChange={handleChange}
                      className="border-teal-200 focus:border-teal-400"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="surgeryDate">Data da cirurgia</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        id="surgeryDate"
                        name="surgeryDate"
                        type="date"
                        value={formData.surgeryDate}
                        onChange={handleChange}
                        className="pl-10 border-teal-200 focus:border-teal-400"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-1 rounded border-teal-300 text-teal-600 focus:ring-teal-500"
                  required
                />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  Concordo com os{" "}
                  <a href="#" className="text-teal-600 hover:text-teal-700 font-medium">
                    Termos de Uso
                  </a>{" "}
                  e{" "}
                  <a href="#" className="text-teal-600 hover:text-teal-700 font-medium">
                    Política de Privacidade
                  </a>
                </label>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-6"
              >
                {isLoading ? (
                  "Criando conta..."
                ) : (
                  <>
                    Criar conta
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-gray-600">Já tem uma conta? </span>
              <Link href="/login" className="text-teal-600 hover:text-teal-700 font-semibold">
                Faça login
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
