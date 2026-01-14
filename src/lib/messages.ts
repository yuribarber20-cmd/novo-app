export interface Message {
  id: string;
  text: string;
}

export interface Tone {
  id: string;
  name: string;
  messages: Message[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  tones: Tone[];
}

export const categories: Category[] = [
  {
    id: "primeiro-contato",
    name: "Primeiro contato",
    icon: "👋",
    tones: [
      {
        id: "profissional",
        name: "Profissional",
        messages: [
          {
            id: "1",
            text: "Olá, {{nome}}! Antes de te passar qualquer informação, posso entender rapidamente o que você busca com {{produto}}?",
          },
          {
            id: "2",
            text: "{{nome}}, posso te orientar de forma objetiva para indicar a melhor opção para o seu objetivo.",
          },
          {
            id: "3",
            text: "Trabalho com soluções focadas em resultado. Posso te explicar rapidamente?",
          },
          {
            id: "4",
            text: "Posso te mostrar como isso funciona na prática e se realmente faz sentido pra você.",
          },
          {
            id: "5",
            text: "Vamos direto ao que resolve, sem perder tempo.",
          },
        ],
      },
      {
        id: "direto",
        name: "Direto",
        messages: [
          {
            id: "1",
            text: "{{nome}}, prefere uma explicação rápida ou já quer ir para valores?",
          },
          {
            id: "2",
            text: "Posso te indicar a melhor opção agora.",
          },
          {
            id: "3",
            text: "Vamos resolver isso hoje?",
          },
          {
            id: "4",
            text: "Me diz só uma coisa antes de eu te passar o preço.",
          },
          {
            id: "5",
            text: "Quer algo simples ou completo?",
          },
        ],
      },
      {
        id: "persuasivo",
        name: "Persuasivo",
        messages: [
          {
            id: "1",
            text: "{{nome}}, a maioria das pessoas que me chama está com essa mesma dúvida — e resolve rápido.",
          },
          {
            id: "2",
            text: "Esse {{produto}} foi pensado para quem quer resultado, não conversa longa.",
          },
          {
            id: "3",
            text: "Posso te mostrar como isso economiza tempo e evita erro.",
          },
          {
            id: "4",
            text: "Em poucos minutos você já entende se vale a pena.",
          },
          {
            id: "5",
            text: "Posso te explicar com um exemplo real?",
          },
        ],
      },
    ],
  },
  {
    id: "preco-sumiu",
    name: "Cliente pediu preço e sumiu",
    icon: "💰",
    tones: [
      {
        id: "educado",
        name: "Educado",
        messages: [
          {
            id: "1",
            text: "Oi, {{nome}}! Retomando por aqui para confirmar se ficou alguma dúvida antes de seguir.",
          },
          {
            id: "2",
            text: "Às vezes a mensagem se perde, então estou voltando para alinhar 😊",
          },
          {
            id: "3",
            text: "Caso o momento não seja ideal, posso falar com você depois.",
          },
          {
            id: "4",
            text: "Fico à disposição para ajustar algo, se precisar.",
          },
          {
            id: "5",
            text: "Prefere que eu retome em outro horário?",
          },
        ],
      },
      {
        id: "direto",
        name: "Direto",
        messages: [
          {
            id: "1",
            text: "{{nome}}, conseguimos avançar com isso?",
          },
          {
            id: "2",
            text: "O valor ficou claro pra você?",
          },
          {
            id: "3",
            text: "Seguimos agora ou prefere deixar para depois?",
          },
          {
            id: "4",
            text: "Posso confirmar por aqui?",
          },
          {
            id: "5",
            text: "Quer resolver isso hoje?",
          },
        ],
      },
      {
        id: "persuasivo",
        name: "Persuasivo",
        messages: [
          {
            id: "1",
            text: "{{nome}}, esse valor já inclui tudo para evitar surpresas depois.",
          },
          {
            id: "2",
            text: "É exatamente essa opção que mais funciona para quem estava na sua situação.",
          },
          {
            id: "3",
            text: "Posso ajustar a melhor condição possível agora.",
          },
          {
            id: "4",
            text: "Essa condição não costuma ficar aberta por muito tempo.",
          },
          {
            id: "5",
            text: "Quer aproveitar enquanto está disponível?",
          },
        ],
      },
    ],
  },
  {
    id: "cliente-sumido",
    name: "Cliente sumido / Reativação",
    icon: "🔄",
    tones: [
      {
        id: "educado",
        name: "Educado",
        messages: [
          {
            id: "1",
            text: "Oi, {{nome}}! Passando para retomar nosso contato e ver se posso te ajudar agora.",
          },
          {
            id: "2",
            text: "Às vezes o timing muda, então estou voltando para alinhar.",
          },
          {
            id: "3",
            text: "Fico à disposição caso ainda faça sentido para você.",
          },
          {
            id: "4",
            text: "Só confirmando se você resolveu por outro caminho.",
          },
          {
            id: "5",
            text: "Qualquer coisa, é só me avisar 😊",
          },
        ],
      },
      {
        id: "direto",
        name: "Direto",
        messages: [
          {
            id: "1",
            text: "{{nome}}, retomamos isso?",
          },
          {
            id: "2",
            text: "Ainda faz sentido pra você?",
          },
          {
            id: "3",
            text: "Posso te atender agora.",
          },
          {
            id: "4",
            text: "Seguimos ou encerro?",
          },
          {
            id: "5",
            text: "Prefere resolver hoje ou outro dia?",
          },
        ],
      },
      {
        id: "persuasivo",
        name: "Persuasivo",
        messages: [
          {
            id: "1",
            text: "Surgiu uma condição melhor desde a última vez que conversamos.",
          },
          {
            id: "2",
            text: "Esse é o tipo de solução que resolve rápido.",
          },
          {
            id: "3",
            text: "Posso te mostrar uma alternativa mais interessante agora.",
          },
          {
            id: "4",
            text: "Vale a pena retomarmos essa conversa.",
          },
          {
            id: "5",
            text: "Posso te explicar em 2 minutos?",
          },
        ],
      },
    ],
  },
  {
    id: "fechamento",
    name: "Fechamento",
    icon: "✅",
    tones: [
      {
        id: "profissional",
        name: "Profissional",
        messages: [
          {
            id: "1",
            text: "{{nome}}, posso confirmar o fechamento e deixar tudo organizado pra você?",
          },
          {
            id: "2",
            text: "Se estiver tudo certo, já sigo com o processo.",
          },
          {
            id: "3",
            text: "Posso avançar com essa opção agora.",
          },
          {
            id: "4",
            text: "Fico aguardando sua confirmação para seguir.",
          },
          {
            id: "5",
            text: "Confirmando hoje, já deixo tudo alinhado.",
          },
        ],
      },
      {
        id: "direto",
        name: "Direto",
        messages: [
          {
            id: "1",
            text: "Fechamos agora?",
          },
          {
            id: "2",
            text: "Posso considerar confirmado?",
          },
          {
            id: "3",
            text: "Avanço?",
          },
          {
            id: "4",
            text: "Confirmo aqui?",
          },
          {
            id: "5",
            text: "Vamos seguir?",
          },
        ],
      },
      {
        id: "persuasivo",
        name: "Persuasivo",
        messages: [
          {
            id: "1",
            text: "Garantindo agora, você já resolve isso hoje.",
          },
          {
            id: "2",
            text: "Essa é a opção mais segura no momento.",
          },
          {
            id: "3",
            text: "Posso reservar essa condição pra você.",
          },
          {
            id: "4",
            text: "Vale a pena fechar agora.",
          },
          {
            id: "5",
            text: "Quer garantir antes de encerrar?",
          },
        ],
      },
    ],
  },
  {
    id: "urgencia",
    name: "Urgência / Escassez",
    icon: "⚡",
    tones: [
      {
        id: "geral",
        name: "Geral",
        messages: [
          {
            id: "1",
            text: "{{nome}}, estou finalizando as confirmações agora.",
          },
          {
            id: "2",
            text: "Restam poucas oportunidades nessa condição.",
          },
          {
            id: "3",
            text: "Depois de hoje, não consigo manter esse valor.",
          },
          {
            id: "4",
            text: "Estou segurando por pouco tempo.",
          },
          {
            id: "5",
            text: "Últimas confirmações do dia.",
          },
          {
            id: "6",
            text: "Encerrando em breve.",
          },
          {
            id: "7",
            text: "Agora é o melhor momento para seguir.",
          },
          {
            id: "8",
            text: "Quer garantir antes de fechar?",
          },
          {
            id: "9",
            text: "Depois disso, só na próxima janela.",
          },
          {
            id: "10",
            text: "Preferi te avisar antes de encerrar.",
          },
        ],
      },
    ],
  },
  {
    id: "cobranca",
    name: "Cobrança educada",
    icon: "📋",
    tones: [
      {
        id: "geral",
        name: "Geral",
        messages: [
          {
            id: "1",
            text: "{{nome}}, passando para alinhar o que ficou pendente.",
          },
          {
            id: "2",
            text: "Só confirmando se seguimos conforme combinado.",
          },
          {
            id: "3",
            text: "Fico no aguardo do seu retorno para prosseguir.",
          },
          {
            id: "4",
            text: "Me avisa quando puder, por favor.",
          },
          {
            id: "5",
            text: "Preciso apenas da sua confirmação.",
          },
          {
            id: "6",
            text: "Posso encerrar ou seguimos?",
          },
          {
            id: "7",
            text: "Aguardo seu ok para avançar.",
          },
          {
            id: "8",
            text: "Qualquer dúvida, me chama.",
          },
          {
            id: "9",
            text: "Retomando para não ficar pendente.",
          },
          {
            id: "10",
            text: "Tudo certo por aí?",
          },
        ],
      },
    ],
  },
  {
    id: "pos-venda",
    name: "Pós-venda",
    icon: "🎉",
    tones: [
      {
        id: "geral",
        name: "Geral",
        messages: [
          {
            id: "1",
            text: "{{nome}}, agradeço pela confiança. Qualquer coisa, estou por aqui.",
          },
          {
            id: "2",
            text: "Foi um prazer te atender.",
          },
          {
            id: "3",
            text: "Espero que tenha uma ótima experiência.",
          },
          {
            id: "4",
            text: "Qualquer ajuste, é só me chamar.",
          },
          {
            id: "5",
            text: "Fico à disposição para o que precisar.",
          },
          {
            id: "6",
            text: "Conte comigo.",
          },
          {
            id: "7",
            text: "Depois me conta como foi.",
          },
          {
            id: "8",
            text: "Obrigado por escolher meu trabalho.",
          },
          {
            id: "9",
            text: "Seguimos à disposição.",
          },
          {
            id: "10",
            text: "Sempre que precisar, me chama.",
          },
        ],
      },
    ],
  },
  {
    id: "indicacao",
    name: "Pedido de indicação",
    icon: "🤝",
    tones: [
      {
        id: "geral",
        name: "Geral",
        messages: [
          {
            id: "1",
            text: "{{nome}}, se conhecer alguém que precise de algo parecido, fico feliz com a indicação.",
          },
          {
            id: "2",
            text: "Atendo indicações com o mesmo cuidado e prioridade.",
          },
          {
            id: "3",
            text: "Caso alguém pergunte, pode passar meu contato.",
          },
          {
            id: "4",
            text: "Indicações ajudam muito meu trabalho.",
          },
          {
            id: "5",
            text: "Se lembrar de alguém, pode me avisar.",
          },
          {
            id: "6",
            text: "Fico à disposição para atender amigos ou conhecidos.",
          },
          {
            id: "7",
            text: "Sua indicação é muito bem-vinda.",
          },
          {
            id: "8",
            text: "Vou cuidar com o mesmo padrão de qualidade.",
          },
          {
            id: "9",
            text: "Se alguém estiver buscando isso, me chama.",
          },
          {
            id: "10",
            text: "Obrigado pela indicação 👊",
          },
        ],
      },
    ],
  },
];
