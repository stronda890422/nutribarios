"use client";

import { Clock, Home, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function PendingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-md w-full border-2 border-amber-200 shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
            <Clock className="w-12 h-12 text-white" />
          </div>
          <CardTitle className="text-3xl text-amber-700">Pagamento Pendente</CardTitle>
          <CardDescription className="text-base">
            Estamos aguardando a confirmação do seu pagamento
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-700">
              <strong>Seu pedido foi recebido!</strong>
            </p>
            <p className="text-sm text-gray-600">
              O pagamento está sendo processado. Isso pode levar alguns minutos ou até 2 dias úteis, dependendo do método escolhido.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">O que fazer agora:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>Aguarde o e-mail de confirmação</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>Verifique o status do pagamento no seu banco</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>Em caso de dúvidas, entre em contato com nosso suporte</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-800">
              <strong>Dica:</strong> Você receberá uma notificação assim que o pagamento for confirmado.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button asChild className="flex-1 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
              <Link href="/">
                <Home className="w-4 h-4 mr-2" />
                Voltar ao início
              </Link>
            </Button>
            <Button asChild variant="outline" className="flex-1 border-amber-200 hover:bg-amber-50">
              <Link href="/profile">
                <RefreshCw className="w-4 h-4 mr-2" />
                Verificar status
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
