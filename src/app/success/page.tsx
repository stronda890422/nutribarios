"use client";

import { CheckCircle, Home, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-md w-full border-2 border-emerald-200 shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <CardTitle className="text-3xl text-emerald-700">Pagamento Confirmado!</CardTitle>
          <CardDescription className="text-base">
            Sua assinatura foi ativada com sucesso
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-700">
              <strong>Parabéns!</strong> Você agora tem acesso completo ao seu plano.
            </p>
            <p className="text-sm text-gray-600">
              Um e-mail de confirmação foi enviado com todos os detalhes da sua assinatura.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Próximos passos:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">1.</span>
                <span>Complete seu perfil com seus dados de saúde</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">2.</span>
                <span>Explore as receitas e conteúdos exclusivos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">3.</span>
                <span>Agende sua primeira consulta nutricional</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button asChild className="flex-1 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Ir para o início
              </Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 border-teal-200 hover:bg-teal-50">
              <Link href="/profile">
                <FileText className="w-4 h-4 mr-2" />
                Ver meu perfil
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
