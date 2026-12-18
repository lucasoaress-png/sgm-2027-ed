/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL & REGRAS DE NEGÓCIO — PORTAL SGM 2027 (TODA A ED)
 * Paróquia São Judas Tadeu - Taguatinga (Arquidiocese de Brasília)
 * ============================================================================
 * Este arquivo reúne as configurações públicas compartilhadas entre:
 * 1. O Painel da Equipe Dirigente (index.html — protegido por senha no servidor Google)
 * 2. O Formulário de Solicitação de Camisetas por Equipe (camisetas.html)
 * 3. O Formulário de Pré-Inscrição de Encontristas - Pasta de Fichas (pre-inscricao.html)
 */

const CONFIG_SGM = {
  // Cole aqui a URL "/exec" do Apps Script da Planilha Central do SGM 2027:
  URL_API_PLANILHA: "",

  ARQUIDIOCESE: "Arquidiocese de Brasília",
  PAROQUIA: "Paróquia São Judas Tadeu • Taguatinga",
  ENCONTRO: "XXI Encontro do Segue-me",
  ANO: 2027,
  PADROEIRA: "Nossa Senhora Aparecida",

  // Camiseta Oficial Vencedora (Modelo 6 — Milagre dos Pescadores)
  CAMISETA_OFICIAL: {
    nome: "Camiseta Oficial XXI SGM — Milagre dos Pescadores (Nossa Senhora Aparecida)",
    tecido: "100% Poliéster",
    imgBranca: "./assets/imagens/camiseta-oficial-branca.jpg",
    imgMarinho: "./assets/imagens/camiseta-oficial-marinho.jpg",
    cores: [
      "Branca (Estampa Azul-Marinho)",
      "Azul-Marinho (Estampa Branca)"
    ],
    modelagens: {
      "Tradicional (Unissex)": ["PP", "P", "M", "G", "GG", "XG"],
      "Baby Look": ["P", "M", "G", "GG"]
    }
  },

  // Lista oficial de Equipes de Trabalho do Encontro (padrão DNS / Arquidiocese de Brasília)
  EQUIPES_TRABALHO: [
    "Equipe Dirigente (ED)",
    "Executiva — Comando",
    "Executiva — Espiritualizadores",
    "Pós-Encontro",
    "Bandinha / Canto",
    "Boa Vontade",
    "Círculos (Tios e Jovens)",
    "Compras",
    "Cozinha",
    "Liturgia e Vigília",
    "Limpeza / Ordem",
    "Mini-Mercado / Lanchonete",
    "Recepção / Palestras",
    "Sala",
    "Secretaria",
    "Som e Iluminação",
    "Trânsito / Estacionamento",
    "Outra Equipe"
  ],

  /**
   * REGRA OFICIAL DE PREÇOS DAS CAMISETAS (APROVADA COM O PO):
   * - PIX ou Dinheiro: 1 peça = R$ 35,00 | 2 ou mais peças no mesmo pedido = R$ 30,00 cada
   * - Cartão de Crédito: 1 peça = R$ 40,00 | 2 ou mais peças no mesmo pedido = R$ 35,00 cada
   */
  calcularValorPedidoCamisetas(qtdPecas, formaPagamento) {
    const qtd = Math.max(0, Number(qtdPecas) || 0);
    if (qtd === 0) return { unitario: 0, total: 0, promocaoAtiva: false };

    const ehCredito = String(formaPagamento || "").toLowerCase().includes("credito") ||
                      String(formaPagamento || "").toLowerCase().includes("crédito");
    const promocaoAtiva = qtd >= 2;

    let unitario;
    if (ehCredito) {
      unitario = promocaoAtiva ? 35 : 40;
    } else {
      unitario = promocaoAtiva ? 30 : 35;
    }

    return {
      unitario,
      total: qtd * unitario,
      promocaoAtiva
    };
  },

  // Formata números em Reais (R$)
  moeda(valor) {
    return (Number(valor) || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  },

  // Calcula idade exata a partir da Data de Nascimento (para triagem do DNS na Pasta de Fichas)
  calcularIdade(dataNascimentoIso) {
    if (!dataNascimentoIso) return "";
    const partes = String(dataNascimentoIso).split("-");
    if (partes.length !== 3) return "";
    const nasc = new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
    if (isNaN(nasc.getTime())) return "";
    const hoje = new Date();
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) {
      idade--;
    }
    return idade >= 0 && idade < 120 ? idade : "";
  },

  escaparHtml(texto) {
    return String(texto ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
};
