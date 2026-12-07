import { useEffect, useRef } from "react";

import { bindRdUtmFields } from "../../lib/rd-utm";

/*
 * Formulário do RD Station da LP "More na praia" — o mesmo id que a página
 * original (projeto cozy-coder-s-corner no Lovable) já usava, então os leads
 * continuam caindo no mesmo formulário. O redirect para /obrigado/more-na-praia
 * não mora aqui: é configurado no painel do RD, como nas outras LPs.
 */
const RD_FORM_ID = "praia-do-futuro-1778311fd354e98c6751";
const RD_TOKEN = "UA-169812363-1";
const RD_SCRIPT_SRC =
  "https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js";

declare global {
  interface Window {
    RDStationForms?: new (formId: string, token: string) => { createForm: () => void };
  }
}

/** Carrega o script do RD uma única vez — mesma receita das outras LPs. */
let scriptPromise: Promise<void> | null = null;

function loadRdScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    if (window.RDStationForms) {
      resolve();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${RD_SCRIPT_SRC}"]`);
    const script = existing ?? document.createElement("script");

    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("RD Station: script não carregou")), {
      once: true,
    });

    if (!existing) {
      script.src = RD_SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  });

  return scriptPromise;
}

export function LeadForm() {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const container = formRef.current;
    if (!container) return;

    // Preenche os `cf_utm_*` quando o RD injetar o formulário — ver src/lib/rd-utm.ts.
    const unbindUtm = bindRdUtmFields(container);

    loadRdScript()
      .then(() => {
        if (cancelled || !window.RDStationForms) return;

        /* Marca no nó e ANTES da chamada — ver a nota em viver-hype/LeadForm. */
        if (container.dataset["rdMounted"] === "1") return;
        container.dataset["rdMounted"] = "1";
        container.replaceChildren();
        new window.RDStationForms(RD_FORM_ID, RD_TOKEN).createForm();
      })
      .catch((error: unknown) => {
        console.error(error);
      });

    return () => {
      cancelled = true;
      unbindUtm();
    };
  }, []);

  return <div role="main" id={RD_FORM_ID} ref={formRef} />;
}
