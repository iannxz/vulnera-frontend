export const copy = {
  brand: "VULNERA",
  tagline: "Adversarial clarity for critical systems",

  preloader: [
    "// INITIATING SECURE SESSION",
    "Security is not a checklist.",
    "It is a controlled operation.",
  ],

  hero: {
    eyebrow: "[VLN_02 // CORE]",
    headline: ["Adversarial", "clarity for", "critical systems."],
    sub: "Vulnera é uma consultoria ofensiva. Encontramos o que outros assumem que não existe.",
    ctaPrimary: "Entre em contato",
    ctaSecondary: "Conheça a metodologia",
  },

  scrollytelling: {
    label: "[VLN_03 // OPERATION]",
    steps: [
      {
        n: "01",
        title: "Reconhecimento",
        body: "Mapeamos a superfície real exposta — incluindo aquilo que escapou ao inventário oficial. Subdomínios, endpoints internos, ativos esquecidos.",
        state: "MAPPING SURFACE",
      },
      {
        n: "02",
        title: "Exploração",
        body: "Traçamos vetores de ataque encadeados. Não apenas vulnerabilidades isoladas: sequências exploráveis em condições reais de produção.",
        state: "VECTOR CHAINING",
      },
      {
        n: "03",
        title: "Evidência",
        body: "Cada finding vem com prova de conceito reproduzível, request bruto, payload e impacto observado. Sem suposição, sem inflar severidade.",
        state: "PROOF CAPTURED",
      },
      {
        n: "04",
        title: "Correção",
        body: "Acompanhamos remediation com o seu time e fechamos o ciclo com retest documentado. O findings só fecha quando o risco fecha.",
        state: "STATE: HARDENED",
      },
    ],
  },

  about: {
    label: "[VLN_04 // OPS]",
    title: "Operação ofensiva, não auditoria de papel.",
    body: "Vulnera nasceu para empresas que operam sob risco real: fintechs, healthtechs, infraestrutura crítica e produtos com escala. Trabalhamos como uma extensão do seu time de segurança, não como um vendor de checklist.",
    stats: [
      { k: "EST.", v: "2021" },
      { k: "OPS", v: "BR / EU" },
      { k: "ENGAGEMENTS", v: "47" },
      { k: "REGULATED SECTORS", v: "12" },
      { k: "POST-RETEST LEAKS", v: "00" },
    ],
  },

  services: {
    label: "[VLN_05 // SERVICES]",
    title: "Capabilities",
    items: [
      { id: "WEB", title: "Pentest Web", line: "Aplicações em produção sob carga.", bullets: ["OWASP Top 10 + lógica de negócio", "Bypass de autenticação e autorização", "Race conditions e abuso de fluxo"] },
      { id: "MOB", title: "Pentest Mobile", line: "iOS e Android, runtime e binário.", bullets: ["Static + dynamic analysis", "SSL pinning, jailbreak detection", "Reverse engineering e tampering"] },
      { id: "API", title: "Pentest API", line: "REST, GraphQL e gRPC.", bullets: ["BOLA, BOPLA, mass assignment", "Rate limit e abuse cases", "Schema introspection e fuzzing"] },
      { id: "CLD", title: "Cloud Security Review", line: "AWS, GCP e Azure.", bullets: ["IAM e privilege escalation paths", "Postura de rede e exposição", "Misconfig em workloads e dados"] },
      { id: "RED", title: "Red Team", line: "Simulação adversarial multivetor.", bullets: ["Initial access realista", "Lateral movement em AD/Cloud", "Objetivos de negócio acordados"] },
      { id: "RPT", title: "Relatório Executivo & Técnico", line: "Risco traduzido para decisão.", bullets: ["Sumário acionável para C-level", "Findings reproduzíveis para o time técnico", "Roadmap de remediation priorizado"] },
    ],
  },

  methodology: {
    label: "[VLN_06 // METHODOLOGY]",
    title: "Six controlled stages.",
    sub: "Sem improviso. Cada engagement segue o mesmo pipeline auditável.",
    steps: [
      { code: "01", k: "Scope", body: "Definição de alvos, regras de engajamento, janelas e critérios de sucesso." },
      { code: "02", k: "Recon", body: "Mapeamento ativo e passivo da superfície exposta e adjacente." },
      { code: "03", k: "Exploit", body: "Validação prática dos vetores identificados, com PoC reproduzível." },
      { code: "04", k: "Validate", body: "Confirmação de impacto, severidade real e exploitabilidade encadeada." },
      { code: "05", k: "Report", body: "Entrega executiva e técnica, com evidência bruta e roadmap." },
      { code: "06", k: "Retest", body: "Reteste das remediations. O caso só fecha quando o risco fecha." },
    ],
  },

  differentials: {
    label: "[VLN_07 // PRINCIPLES]",
    items: [
      "Exploração validada, não suposição.",
      "Relatórios acionáveis.",
      "Risco traduzido para decisão.",
      "Correção acompanhada até o reteste.",
    ],
  },

  team: {
    label: "[VLN_08 // OPERATORS]",
    title: "Operadores.",
    sub: "Time enxuto, sênior, sem terceirização.",
    members: [
      { code: "OPERATOR_01", handle: "@nyx", role: "Lead Offensive", certs: ["OSCP", "OSEP", "CRTO"], years: "11y", focus: "Web app, lógica de negócio, auth bypass." },
      { code: "OPERATOR_02", handle: "@vex", role: "Cloud & IAM", certs: ["OSCP", "AWS SCS", "GCP PSE"], years: "9y", focus: "AWS/GCP/Azure, privilege paths, postura." },
      { code: "OPERATOR_03", handle: "@rune", role: "Mobile & Binary", certs: ["OSWE", "OSED"], years: "8y", focus: "iOS/Android runtime, RE, bin patching." },
      { code: "OPERATOR_04", handle: "@echo", role: "Reporting & GRC", certs: ["CISSP", "ISO 27001 LA"], years: "10y", focus: "Tradução de risco, compliance, C-level." },
    ],
  },

  contact: {
    label: "[VLN_09 // CONTACT]",
    title: "Toda decisão de segurança começa com evidência.",
    sub: "Conte qual sistema você precisa colocar à prova. Respondemos em 24h úteis com escopo proposto.",
    cta: "Solicitar contato",
  },

  footer: {
    status: "SYSTEMS NOMINAL",
    address: "São Paulo · Lisboa",
    legal: "VULNERA OPS LTDA · Confidencialidade contratual em todas as fases.",
  },
} as const;
