"use client";

import { useEffect } from "react";
import { trackOnce } from "@/lib/track";

/** Fires the conversion only when a form was really sent in this tab, so a direct visit or a reload never counts. */
export function Conversion() {
  useEffect(() => {
    try {
      const lead = JSON.parse(sessionStorage.getItem("hp-lead") ?? "null") as { id: string; kind: string } | null;
      if (!lead) return;
      trackOnce(lead.id, lead.kind === "commercial" ? "commercial_inquiry" : "generate_lead", { lead_type: lead.kind, transaction_id: lead.id });
    } catch {}
  }, []);
  return null;
}
