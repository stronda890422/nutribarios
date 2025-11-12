"use client";

import { XCircle, Home, Mail, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function FailurePage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="max-w-md w-full border-2 border-red-200 shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-red-400 to-rose-500 rounded-full flex items-center justify-center">
            <XCircle className="w-12 h-12 text-white" />
          </div>
          <CardTitle className="text-3xl text-red-700">Pagamento Não Aprovado</CardTitle>
          <CardDescription className="text-base">
            Não foi possível processar seu pagamento
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-700">
              <strong>Ops!</strong> Algo deu errado com o pagamento.
            </p>
            <p className="text-sm text-gray-600">
              Não se preocupe, nenhum valor foi cobrado. Você pode tentar novamente.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Possíveis causas:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>Saldo insuficiente ou limite excedido</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>Dados do cartão incorretos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>Cartão bloqueado ou vencido</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold">•</span>
                <span>Problema temporário com a operadora</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-800">
              <strong>Dica:</strong> Verifique os dados do seu cartão ou tente outro método de pagamento.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <Button asChild className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600">
              <Link href="/#plans">
                <RefreshCw className="w-4 h-4 mr-2" />
                Tentar novamente
              </Link>
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button asChild variant="outline" className="border-teal-200 hover:bg-teal-50">
                <Link href="/">
                  <Home className="w-4 h-4 mr-2" />
                  Início
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-teal-200 hover:bg-teal-50">
                <Link href="/support">
                  <Mail className="w-4 h-4 mr-2" />
                  Suporte
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
