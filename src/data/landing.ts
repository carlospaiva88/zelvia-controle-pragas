export const problemSignals = [
  {
    title: "Sinais recorrentes",
    description:
      "A presença frequente de insetos ou roedores pode indicar pontos de acesso, abrigo ou alimento que precisam ser avaliados.",
  },
  {
    title: "Ocorrências em áreas específicas",
    description:
      "Cozinhas, despensas, ralos, forros, jardins e depósitos exigem abordagens diferentes conforme o ambiente.",
  },
  {
    title: "Problemas que retornam",
    description:
      "Quando a situação reaparece, apenas tratar o ponto visível pode não ser suficiente para controlar a origem.",
  },
  {
    title: "Necessidade de prevenção",
    description:
      "Empresas, condomínios e imóveis com circulação constante podem se beneficiar de acompanhamento preventivo.",
  },
] as const;

export const services = [
  {
    number: "01",
    title: "Desinsetização planejada",
    description:
      "Controle de baratas, formigas, mosquitos, pulgas, carrapatos e outros insetos, conforme a avaliação do ambiente.",
    context:
      "Residências, condomínios, comércios, cozinhas, depósitos e áreas de circulação.",
    highlight: "Avaliação do ambiente e orientação antes do atendimento.",
  },
  {
    number: "02",
    title: "Desratização",
    description:
      "Identificação de sinais, possíveis acessos e condições que favorecem a presença de roedores.",
    context:
      "Casas, condomínios, estabelecimentos comerciais, depósitos e áreas externas.",
    highlight: "Controle associado a orientação preventiva.",
  },
  {
    number: "03",
    title: "Descupinização",
    description:
      "Avaliação de indícios de cupins em móveis, estruturas, batentes, forros e outros pontos do imóvel.",
    context:
      "Ambientes residenciais, empresariais e estruturas com elementos de madeira.",
    highlight: "Procedimento definido conforme o tipo e a extensão dos sinais.",
  },
  {
    number: "04",
    title: "Controle preventivo",
    description:
      "Acompanhamento periódico para reduzir condições favoráveis ao aparecimento e à recorrência de pragas.",
    context:
      "Condomínios, restaurantes, comércios, clínicas, escolas e empresas.",
    highlight: "Periodicidade alinhada ao perfil de cada operação.",
  },
  {
    number: "05",
    title: "Planos para empresas e condomínios",
    description:
      "Atendimento estruturado para ambientes que precisam de organização, registro e continuidade operacional.",
    context:
      "Condomínios, estabelecimentos alimentícios, escritórios, lojas e galpões.",
    highlight: "Planejamento, acompanhamento e comunicação organizada.",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Primeiro contato",
    description:
      "O cliente informa os sinais observados, o tipo de ambiente e a localização do imóvel.",
    detail: "WhatsApp ou formulário",
  },
  {
    number: "02",
    title: "Entendimento da situação",
    description:
      "A equipe reúne informações iniciais para compreender a frequência, os pontos afetados e o contexto do problema.",
    detail: "Levantamento orientado",
  },
  {
    number: "03",
    title: "Avaliação do ambiente",
    description:
      "Quando necessário, o local é analisado para identificar acessos, abrigos e condições que favorecem a ocorrência.",
    detail: "Diagnóstico técnico",
  },
  {
    number: "04",
    title: "Definição do atendimento",
    description:
      "O procedimento, as orientações e o cronograma são definidos conforme o ambiente e a situação encontrada.",
    detail: "Planejamento",
  },
  {
    number: "05",
    title: "Execução e orientação",
    description:
      "O atendimento é realizado com instruções claras sobre preparação, retorno, limpeza e cuidados posteriores.",
    detail: "Procedimento orientado",
  },
  {
    number: "06",
    title: "Acompanhamento",
    description:
      "A evolução da situação pode ser acompanhada para orientar novas ações ou medidas preventivas.",
    detail: "Continuidade",
  },
] as const;

export const environmentProfiles = [
  {
    code: "R.01",
    label: "Atendimento residencial",
    title: "Proteção alinhada à rotina do imóvel.",
    description:
      "Cada residência possui características próprias. O atendimento considera os ambientes afetados, a circulação de pessoas e os cuidados necessários antes e depois do procedimento.",
    items: [
      "Casas e apartamentos",
      "Cozinhas e despensas",
      "Quintais e jardins",
      "Forros e áreas técnicas",
      "Imóveis ocupados ou vazios",
    ],
    note:
      "Orientações adaptadas à presença de crianças, animais e pessoas com necessidades específicas.",
    variant: "residential",
  },
  {
    code: "E.02",
    label: "Atendimento empresarial",
    title: "Controle integrado à continuidade da operação.",
    description:
      "Empresas precisam conciliar o atendimento com horários, circulação, exigências internas e preservação da rotina operacional.",
    items: [
      "Restaurantes e cozinhas",
      "Comércios e escritórios",
      "Clínicas e escolas",
      "Depósitos e galpões",
      "Condomínios e áreas comuns",
    ],
    note:
      "Planejamento de horários, áreas prioritárias e comunicação com os responsáveis pela operação.",
    variant: "business",
  },
] as const;

export const safetyGuidelines = [
  {
    number: "01",
    title: "Preparação do ambiente",
    description:
      "Alguns procedimentos podem exigir organização prévia, proteção de utensílios ou liberação de determinadas áreas.",
  },
  {
    number: "02",
    title: "Pessoas e animais",
    description:
      "A necessidade de afastamento e o período de retorno dependem do método, do ambiente e das orientações técnicas.",
  },
  {
    number: "03",
    title: "Limpeza posterior",
    description:
      "A limpeza deve seguir as instruções recebidas para não comprometer o procedimento nem gerar exposição desnecessária.",
  },
  {
    number: "04",
    title: "Prevenção de recorrência",
    description:
      "Correções em acessos, armazenamento, umidade, resíduos e organização podem complementar o controle realizado.",
  },
] as const;