"use client";

import React, { useState } from "react";
import { AppSidebar, AppHeader } from "@/components/layout";
import { Dashboard } from "@/components/dashboard";
import { CertificadoINEAForm, CertificadoNormalForm } from "@/components/forms/certificados";
import { CrearTituloForm, CartaPasanteForm } from "@/components/forms/titulo";
import { AntecedentesPenalesForm, CertificadoCovidForm } from "@/components/forms/penales-covid";
import { RecetaIMSSForm, IncapacidadIMSSForm } from "@/components/forms/imss";
import { ConstanciaFiscalForm, ConstanciaFiscalCURPForm } from "@/components/forms/rfc";
import { ActaNacimientoForm, NumeroSeguroForm } from "@/components/forms/actas-nss";
import { UsuariosForm, BloquearCURPForm } from "@/components/forms/usuarios";
import type { PageId } from "@/lib/constants";

const PAGE_TITLES: Record<PageId, string> = {
  inicio: "Inicio",
  usuarios: "Usuarios",
  "bloquear-curp": "Bloquear (CURP)",
  "certificado-inea": "Certificado INEA",
  "certificado-normal": "Certificado Normal",
  "crear-titulo": "Crear Titulo",
  "carta-pasante": "Carta Pasante",
  "antecedentes-penales": "Antecedentes Penales",
  "certificado-covid": "Certificados Covid",
  "receta-imss": "Receta IMMS",
  "incapacidad-imss": "Incapacidad IMMS",
  rfc: "RFC",
  "rfc-curp": "RFC CON CURP",
  "acta-nacimiento": "Acta de Nacimiento",
  "numero-seguro": "Numero de Seguro Social",
};

function PageContent({ page, onNavigate }: { page: PageId; onNavigate: (p: PageId) => void }) {
  switch (page) {
    case "inicio":
      return <Dashboard onNavigate={onNavigate} />;
    case "usuarios":
      return <UsuariosForm />;
    case "bloquear-curp":
      return <BloquearCURPForm />;
    case "certificado-inea":
      return <CertificadoINEAForm />;
    case "certificado-normal":
      return <CertificadoNormalForm />;
    case "crear-titulo":
      return <CrearTituloForm />;
    case "carta-pasante":
      return <CartaPasanteForm />;
    case "antecedentes-penales":
      return <AntecedentesPenalesForm />;
    case "certificado-covid":
      return <CertificadoCovidForm />;
    case "receta-imss":
      return <RecetaIMSSForm />;
    case "incapacidad-imss":
      return <IncapacidadIMSSForm />;
    case "rfc":
      return <ConstanciaFiscalForm />;
    case "rfc-curp":
      return <ConstanciaFiscalCURPForm />;
    case "acta-nacimiento":
      return <ActaNacimientoForm />;
    case "numero-seguro":
      return <NumeroSeguroForm />;
    default:
      return <Dashboard onNavigate={onNavigate} />;
  }
}

export default function Home() {
  const [activePage, setActivePage] = useState<PageId>("inicio");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    setSidebarOpen(false); // Close sidebar on mobile after navigation
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <AppSidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        collapsed={!sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <AppHeader
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          userName="Admin"
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8">
            {/* Page title */}
            {activePage !== "inicio" && (
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">
                  {PAGE_TITLES[activePage]}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Yoda - Generador de Documentos
                </p>
              </div>
            )}
            <PageContent page={activePage} onNavigate={handleNavigate} />
          </div>

          {/* Footer */}
          <footer className="border-t bg-white mt-auto">
            <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between text-sm text-muted-foreground">
              <span>2024 &copy; Yoda.</span>
              <span>Diseno y desarrollo por Deckso Gamez</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
