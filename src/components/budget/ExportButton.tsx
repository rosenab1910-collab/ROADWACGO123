"use client";

import { Download } from "lucide-react";
import Papa from "papaparse";
import jsPDF from "jspdf";

export interface ExportButtonProps<T extends Record<string, unknown>> {
  data: T[];
  filename: string;
  label?: string;
}

export function ExportButton<T extends Record<string, unknown>>({
  data,
  filename,
  label = "Export",
}: ExportButtonProps<T>) {
  const exportCsv = () => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPdf = () => {
    const doc = new jsPDF();
    doc.text(label, 10, 10);
    doc.save(`${filename}.pdf`);
  };

  return (
    <div className="flex gap-2">
      <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10">
        <Download className="h-4 w-4" />
        CSV
      </button>
      <button onClick={exportPdf} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10">
        <Download className="h-4 w-4" />
        PDF
      </button>
    </div>
  );
}