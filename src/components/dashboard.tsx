"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FileText,
  Users,
  ShieldCheck,
  Activity,
  TrendingUp,
  FilePlus,
} from "lucide-react";
import { type PageId, DOCUMENTOS_MENU } from "@/lib/constants";

interface DashboardProps {
  onNavigate: (page: PageId) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: "Documentos Generados", value: "1,247", icon: FileText, color: "text-emerald-600" },
    { label: "Usuarios Activos", value: "38", icon: Users, color: "text-blue-600" },
    { label: "CURPs Bloqueados", value: "156", icon: ShieldCheck, color: "text-red-600" },
    { label: "Creditos Disponibles", value: "2,500", icon: Activity, color: "text-amber-600" },
  ];

  const quickActions = DOCUMENTOS_MENU.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold">Bienvenido a YODA</h1>
        <p className="text-emerald-100 mt-1">
          Generador de Documentos - Sistema de Administracion
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`${stat.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-emerald-600" />
          Crear Documento Rapidamente
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((item) => (
            <Card
              key={item.id}
              className="cursor-pointer hover:border-emerald-400 hover:shadow-md transition-all"
              onClick={() => onNavigate(item.id)}
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <FilePlus className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs text-muted-foreground">Click para crear</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { doc: "Certificado INEA", user: "Admin", time: "Hace 5 min" },
              { doc: "Receta IMMS", user: "Admin", time: "Hace 15 min" },
              { doc: "Acta de Nacimiento", user: "Admin", time: "Hace 30 min" },
              { doc: "RFC con CURP", user: "Admin", time: "Hace 1 hora" },
              { doc: "Crear Titulo", user: "Admin", time: "Hace 2 horas" },
            ].map((activity, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-2 border-b last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <div>
                    <p className="text-sm font-medium">{activity.doc}</p>
                    <p className="text-xs text-muted-foreground">Por {activity.user}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
