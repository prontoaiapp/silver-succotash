import {docs} from './v4';
export type LegalSection={heading:string;paragraphs:string[]};
export type PublishedVersion={version:string;effectiveDate:string;publishedDate:string;sections:LegalSection[];pdfUrl?:string};
/** Populate only with final, approved public texts. No drafts or personal data in this repository. */
const releases:Record<string,PublishedVersion[]>={
  "termos-gerais-de-uso": [
    {
      "version": "3.2",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estes Termos formam contrato de adesão entre o usuário e o ProntoAí. As regras específicas apresentadas antes de cada contratação, inclusive preço, deslocamento, cancelamento e prazo, integram estes Termos."
          ]
        },
        {
          "heading": "1. Identificação e aceite",
          "paragraphs": [
            "Estes Termos regulam o acesso e o uso da plataforma ProntoAí, disponibilizada por PRONTOAÍ SOLUÇÕES TECNOLÓGICAS LTDA., inscrita no CNPJ sob nº 66.534.635/0001-87, com sede em Rua Maria Ferreira de Araújo, nº 150, Vila Romar, Peruíbe/SP, CEP 11771-328, doravante “ProntoAí” ou “Plataforma”.",
            "O cadastro e o uso da Plataforma dependem da concordância livre, informada e inequívoca com estes Termos e as condições específicas aplicáveis ao perfil, disponibilizadas previamente, e da ciência da Política de Privacidade. Consentimentos relativos a dados pessoais, quando necessários, serão solicitados separadamente. O ProntoAí manterá registro da versão aceita, data, hora e identificadores técnicos aplicáveis. Cada contratação dependerá de confirmação dos elementos essenciais da transação. Os documentos complementares da Central Jurídica integram estes Termos na medida em que sejam aplicáveis e disponibilizados antes do aceite, sem afastar direitos legais.",
            "A Plataforma é destinada exclusivamente a pessoas com 18 anos ou mais e a representantes de pessoas jurídicas com poderes para vinculá-las. Quem utilizar conta empresarial declara possuir autorização suficiente."
          ]
        },
        {
          "heading": "2. Definições",
          "paragraphs": [
            "| Termo | Significado |",
            "| --- | --- |",
            "| Cliente | Pessoa que solicita e contrata serviço, entrega, frete ou mudança. |",
            "| Profissional | Prestador independente que oferece e executa serviços profissionais. |",
            "| Transportador | Entregador ou motorista independente responsável por entrega, frete ou mudança. |",
            "| Empresa usuária do Operation OPs | Empresa que utiliza entrega sob demanda, venda com entrega ou gestão de equipes (Operation OPs). |",
            "| Comércio parceiro | Estabelecimento que solicita entregas sob demanda ou vende produtos por descrição, com entrega própria ou intermediada. |",
            "| Parceiro | Profissional, transportador, empresa ou comércio cadastrado, conforme o contexto. |",
            "| Solicitação | Pedido criado pelo Cliente com descrição, local, preço de referência ou calculado e demais condições. |",
            "| Taxa de deslocamento | Valor calculado por quilômetro e informado antes da contratação. |",
            "| Garantia operacional | Retenção de 48 horas completas em Serviços pagos eletronicamente, contadas do registro da conclusão; não constitui seguro. |",
            "| Preço de referência | Valor indicativo exibido pela Plataforma para cada categoria, utilizado como ponto de partida da negociação, sem vincular o Parceiro. |",
            "| Multiplicador de demanda | Fator aplicado ao preço de referência em períodos de alta demanda, calculado por critérios objetivos e informado ao Cliente antes da contratação. |",
            "| Comanda | Registro, durante o atendimento, de serviços adicionais propostos pelo Profissional, sujeitos à aprovação individual do Cliente na Plataforma. |",
            "| Colaborador vinculado | Pessoa vinculada à empresa no Operation OPs, com permissões e solicitações administradas pela empresa. |"
          ]
        },
        {
          "heading": "3. O que é o ProntoAí e qual é o seu papel",
          "paragraphs": [
            "O ProntoAí fornece infraestrutura tecnológica para aproximar Clientes e Parceiros independentes, organizar solicitações, permitir propostas e contrapropostas, registrar o aceite, viabilizar geolocalização, acompanhar a execução, processar pagamentos por instituição parceira, registrar evidências, avaliações, cancelamentos e contestações.",
            "O ProntoAí não executa diretamente os serviços, entregas, fretes ou mudanças, não fornece mão de obra própria, não controla a jornada, método de execução ou exclusividade dos Parceiros independentes e não garante demanda mínima, renda ou volume de solicitações. Cada Parceiro decide quando estar disponível e se aceita a solicitação; poderá negociar o preço nas modalidades habilitadas. Na Gestão de Equipes, a empresa contratante administra e distribui atividades aos seus colaboradores e responde pelas obrigações decorrentes dessa relação, sem prejuízo da legislação aplicável.",
            "A recusa ou a ausência de resposta a uma solicitação não gera penalidade, rebaixamento ou bloqueio. Indicadores como taxa de aceite e tempo de resposta têm finalidade exclusivamente informativa e operacional e não são utilizados como critério de punição, ressalvadas as medidas da cláusula 14 por fraude, risco ou conduta proibida.",
            "A independência do Parceiro não afasta direitos obrigatórios do Cliente nem responsabilidades que a lei atribua ao ProntoAí em razão de atos próprios. Nenhuma cláusula destes Termos deve ser interpretada como renúncia antecipada a direito indisponível."
          ]
        },
        {
          "heading": "4. Cadastro, verificação e segurança da conta",
          "paragraphs": [
            "O usuário deve fornecer informações verdadeiras, completas e atualizadas, manter a confidencialidade de suas credenciais e comunicar imediatamente uso indevido. É proibido compartilhar, vender, alugar ou criar contas falsas, duplicadas ou em nome de terceiros sem autorização.",
            "- Profissionais: documento de identificação, fotografia atual, comprovante de residência e, quando disponível, certificado profissionalizante.",
            "- Transportadores: documento de identificação, CNH válida e documento do veículo compatível com a atividade.",
            "- Empresas usuárias do Operation OPs: CNPJ, identificação do representante e documentação dos colaboradores vinculados.",
            "- Comércios que usam somente entrega sob demanda poderão ter procedimento simplificado; o ProntoAí poderá solicitar informações adicionais para prevenção a fraude e cumprimento legal.",
            "Parceiros deverão informar no cadastro seu enquadramento (pessoa física, microempreendedor individual ou pessoa jurídica) e manter atualizados os dados necessários à emissão de documento fiscal e ao recebimento dos valores pelo processador de pagamentos.",
            "O cadastro estará sujeito à validação e aprovação automatizadas pela Plataforma, em até 24 horas, desde que as informações e os documentos fornecidos estejam completos e regulares. Poderão ser solicitadas informações complementares; a aprovação não constitui garantia de idoneidade, qualificação, licença vigente ou resultado. Não há reconhecimento facial biométrico atualmente. Certificados poderão gerar selo informativo de qualificação.",
            "Para categorias que envolvam acesso a residências, guarda de bens ou contato direto com o Cliente, o ProntoAí poderá consultar antecedentes e fontes legítimas para avaliar segurança e integridade. A existência de registro não implica recusa automática: a análise deverá considerar pertinência com a atividade, natureza e gravidade, contexto, tempo transcorrido, riscos e informações adicionais, sem discriminação ilícita. O interessado poderá pedir revisão de decisão que produza efeito relevante."
          ]
        },
        {
          "heading": "5. Solicitação, preço e formação do contrato",
          "paragraphs": [
            "- O Cliente descreve a necessidade, informa local, condições e demais dados solicitados. Serviços podem ser imediatos, agendados ou emergenciais, conforme disponibilidade.",
            "- Nos módulos Serviços e Fretes, a Plataforma apresenta preço de referência e permite negociação livre entre Cliente e Parceiro, por propostas e contrapropostas, sem limite percentual de variação.",
            "- No módulo Entregas, o preço é calculado pela Plataforma. Na ausência de aceite, o Cliente poderá aumentar a oferta progressivamente em incrementos de 10%, mediante confirmação.",
            "- Nas modalidades empresariais de entrega sob demanda e venda com entrega, o preço do transporte intermediado é calculado pela Plataforma. O preço do produto é negociado entre Cliente e comércio.",
            "- Antes da confirmação, serão exibidos o preço final, o deslocamento quando discriminado, o multiplicador de demanda quando aplicável, demais cobranças e condições de cancelamento.",
            "- O contrato entre Cliente e Parceiro se forma com a confirmação final das condições essenciais e o aceite da solicitação, observado o fluxo de pagamento aplicável. O pagamento eletrônico depende de autorização ou confirmação pelo processador; o pagamento em dinheiro, quando habilitado, será realizado diretamente ao Parceiro.",
            "Em períodos de demanda elevada, a Plataforma poderá aplicar multiplicador ao preço de referência ou calculado, considerando fatores de oferta e procura, categoria, região e horário, sem uso de perfil individual do Cliente. O valor será informado antes da confirmação e não alterado unilateralmente após a contratação; acima do limite indicativo aplicável, dependerá de confirmação específica. O Cliente poderá recusar o valor e cancelar sem custo antes da contratação. A Plataforma poderá suspender o multiplicador em situações de calamidade ou emergência pública.",
            "Nos Serviços e Fretes, o Parceiro verifica a descrição e apresenta proposta própria ou aceita o valor de referência. Alterações de escopo, materiais, serviços adicionais registrados na Comanda ou condições exigem novo aceite claro do Cliente na Plataforma. Cobranças não informadas previamente são proibidas.",
            "ProntoAí Empresas (Operation OPs): a entrega sob demanda permite solicitar entregadores sem venda na Plataforma; a venda com entrega permite solicitar produto por descrição, sem catálogo, receber proposta do comércio, confirmar e pagar a compra, com entrega própria ou intermediada; a gestão de equipes permite à empresa vincular colaboradores, aceitar solicitações simultâneas, distribuí-las e acompanhar sua execução. Não se garante prioridade, volume de demandas ou disponibilidade. A empresa responde pelo produto, informações, estoque, preço, documentação fiscal e gestão dos colaboradores, observadas as responsabilidades legais de cada envolvido."
          ]
        },
        {
          "heading": "6. Pagamentos, comissões e documentos fiscais",
          "paragraphs": [
            "Os pagamentos eletrônicos são processados pelo Asaas. Os valores ficam sujeitos à retenção operacional e às condições de liberação, conciliação e estorno aplicáveis ao meio de pagamento. O ProntoAí organiza os repasses semanais aos Parceiros de todos os módulos, conforme calendário informado no aplicativo, descontadas as comissões, tarifas e pendências expressamente previstas. A liberação do valor para compor o saldo elegível não equivale à transferência bancária imediata. O ProntoAí não oferece conta ou carteira digital nem atua como instituição financeira. O processamento e a movimentação financeira observam o arranjo contratado com o Asaas e a legislação.",
            "O ProntoAí poderá cobrar comissões e tarifas previamente informadas. Na Gestão de Equipes, aplica-se mensalidade conforme o plano contratado, sem comissão adicional sobre os serviços executados pela equipe. Na entrega sob demanda e na venda com entrega, não há mensalidade específica da modalidade; poderão incidir taxas de transação e comissão pela entrega intermediada. Não há comissão sobre o produto vendido; quando o comércio utiliza entregador próprio, não incide comissão de entrega ProntoAí. Antecipações e repasses adicionais, quando disponíveis, poderão ser solicitados mediante tarifa informada previamente; mudanças nas condições de repasse serão comunicadas antes da vigência.",
            "Quando disponível, o pagamento em dinheiro é efetuado diretamente ao Profissional. Após a conclusão, será disponibilizado QR Code Pix para quitar a comissão devida ao ProntoAí em até 24 horas. Decorrido o prazo sem quitação, novas solicitações em dinheiro ficam indisponíveis, permanecendo disponíveis as de Pix e cartão. O Profissional autoriza o desconto da pendência comprovada dos créditos elegíveis antes do repasse semanal, limitado ao valor devido e registrado no extrato. A regularização restabelece a modalidade em dinheiro, ressalvadas outras restrições legítimas.",
            "O Parceiro é responsável por tributos, licenças, registros e emissão do documento fiscal ou recibo relativo ao serviço executado, conforme a legislação. O ProntoAí emitirá os documentos fiscais referentes às suas próprias comissões, mensalidades e receitas, quando exigíveis. O Parceiro compromete-se a emitir o documento fiscal no valor integral da operação e autoriza o ProntoAí a prestar às administrações tributárias as informações sobre operações realizadas por seu intermédio, na forma da legislação. Quando admitido pela legislação e mediante anuência do Parceiro, o ProntoAí poderá emitir o documento fiscal em nome dele."
          ]
        },
        {
          "heading": "7. Garantia operacional de 48 horas para serviços profissionais",
          "paragraphs": [
            "A Garantia Operacional ProntoAí aplica-se aos Serviços pagos eletronicamente pela Plataforma. A retenção dura 48 horas completas a partir do registro da conclusão do serviço, inclusive se o Cliente confirmar ou avaliar positivamente antes desse prazo. Na ausência de contestação, o valor torna-se elegível para o próximo repasse semanal, podendo o Profissional solicitar antecipação tarifada quando disponível. O prazo de garantia não é prazo de transferência bancária.",
            "Se houver reclamação dentro das 48 horas, o valor controvertido permanece retido até análise. O ProntoAí poderá solicitar fotografias, comprovantes e manifestações das partes. Confirmada falha de execução, poderá acionar o Profissional original para correção sem custo adicional, respeitada a escolha do consumidor entre as soluções legalmente cabíveis. Se houver recusa ou impossibilidade, poderá encaminhar novo profissional ou viabilizar restituição total ou parcial conforme análise. O novo atendimento poderá considerar o valor original e a taxa de deslocamento, com avaliação e formalização de eventual alteração pela Comanda. A correção de falha não poderá gerar cobrança adicional indevida ao Cliente. A parte interessada poderá pedir revisão pelo suporte.",
            "A Garantia Operacional não constitui seguro, não oferece cobertura securitária e não substitui garantias legais ou contratuais. Reclamações formuladas após 48 horas poderão ser analisadas conforme os direitos legais, inclusive vício oculto e fraude. Nos pagamentos em dinheiro diretamente ao Profissional, não existe retenção financeira nem mecanismo direto de estorno do valor recebido por ele na Plataforma. O ProntoAí poderá mediar conflitos, solicitar correção ou restituição e adotar medidas administrativas cabíveis, preservadas as responsabilidades legais de todos os envolvidos. Recomenda-se Pix ou cartão pela Plataforma para acesso ao mecanismo adicional de proteção financeira."
          ]
        },
        {
          "heading": "8. Cancelamento, ausência e não comparecimento",
          "paragraphs": [
            "- Sem aceite por profissional, ou antes da contratação confirmada: cancelamento gratuito.",
            "- Até quatro minutos após a contratação confirmada, sem início de deslocamento: gratuito. Após quatro minutos, antes do deslocamento, somente poderá incidir taxa se houver mobilização efetivamente comprovada: Serviços, 30% da taxa de deslocamento; Entregas, 15% do preço do transporte; Fretes, 5% do preço do transporte. Sem mobilização comprovada, não haverá cobrança.",
            "- Após deslocamento efetivamente iniciado, antes da execução ou coleta: Serviços, 100% da taxa de deslocamento previamente discriminada; Entregas e Fretes, 15% do preço do transporte. A etapa efetiva da solicitação prevalece sobre o tempo transcorrido, quando a cobrança for legalmente cabível.",
            "- Se o Profissional não comparecer ou cancelar injustificadamente, se houver falha da Plataforma, cobrança indevida ou duplicada, ausência de aceite ou hipótese legal de cancelamento sem ônus, não se aplica taxa ao Cliente. Poderá solicitar novo atendimento ou restituição devida, integral quando cabível.",
            "- Na ausência do Cliente no local do atendimento ou coleta, após chegada registrada, tentativa de contato e tolerância de 15 minutos em Serviços e 10 minutos em Entregas ou Fretes, poderá ser cobrada a taxa de deslocamento integral nos Serviços ou 30% do preço do transporte em Entregas e Fretes; o restante será restituído quando cabível.",
            "- Cancelamento após coleta ou durante transporte: Entregas e Fretes, 50% do preço do transporte, sujeito à proporcionalidade e à solução segura da carga. Durante execução de Serviços: valor proporcional ao trabalho efetivamente prestado e despesas autorizadas. Cancelamentos por risco, item proibido, condição insegura ou assédio serão analisados conforme responsabilidade e legislação.",
            "As taxas por etapa não são cumulativas e não incidem sobre o valor da mercadoria. Poderão compensar mobilização, deslocamento e tempo comprovados, de forma proporcional e previamente informada. Nos pagamentos via Pix ou cartão, as tarifas efetivamente cobradas e não restituídas pelo processador poderão integrar o cálculo do reembolso somente quando legalmente permitido e previamente informado. Antes do cancelamento, o Cliente terá acesso às cobranças aplicáveis e ao saldo a restituir. Não haverá desconto quando a lei garantir restituição integral, inclusive direito de arrependimento quando aplicável. O estorno será solicitado ao processador, e o prazo de crédito dependerá do meio de pagamento e da instituição. As condições específicas constam da Política de Cancelamentos e Reembolsos.",
            "Se o Parceiro desistir antes ou durante o deslocamento, o ProntoAí poderá reencaminhar a solicitação com prioridade, sem nova cobrança ao Cliente por desistência injustificada. Durante execução ou após coleta, o suporte coordena as alternativas de continuidade, devolução ou transferência autorizada; se inviável, haverá restituição total ou parcial conforme execução e direitos legais."
          ]
        },
        {
          "heading": "9. Regras de serviços profissionais",
          "paragraphs": [
            "- O Cliente deve descrever corretamente o serviço, informar endereço completo, inclusive número, fornecer acesso seguro ao local, indicar se possui material ou precisa de orientação e informar riscos relevantes. A Plataforma poderá solicitar fotografias e demais informações necessárias ao orçamento.",
            "- O Profissional deve atuar com diligência, segurança, ferramentas adequadas e autorizações exigidas para a categoria.",
            "- Materiais fornecidos pelo Cliente são de sua responsabilidade quanto à qualidade e adequação, ressalvado o dever de orientação do Profissional. O Profissional responde pelos materiais que fornecer e pelos danos decorrentes de instalação inadequada; o comércio vendedor responde pelo produto vendido nos termos da lei. Materiais ou serviços adicionais exigem orçamento e aprovação prévia pela Comanda, inclusive pagamento pela Plataforma quando aplicável.",
            "- O Profissional responde pela execução, qualidade, danos causados por dolo ou culpa e obrigações fiscais e profissionais, sem prejuízo de responsabilidades legais de outros envolvidos.",
            "- O Cliente deve inspecionar o resultado quando possível, confirmar a conclusão somente após a execução e preservar evidências de eventual problema."
          ]
        },
        {
          "heading": "10. Entregas, fretes e mudanças",
          "paragraphs": [
            "O Cliente declara conteúdo, quantidade, peso, dimensões, valor e cuidados necessários, escolhe veículo compatível e fornece endereços completos e contatos corretos. Recomenda-se valor de mercadoria de até R$ 500,00 em Entregas e R$ 1.000,00 em Fretes, independentemente do veículo. São recomendações de segurança, não limites de contratação ou indenização. A ausência de limite geral não autoriza excesso de peso, dimensão incompatível, infração de trânsito ou transporte sem licença. O Transportador pode recusar carga inadequada, perigosa, divergente ou incompatível com o veículo.",
            "- São proibidos itens ilícitos, roubados, perigosos sem autorização, explosivos, armas ou munições sem autorização, drogas ilícitas, valores ou documentos cuja circulação seja proibida e qualquer item vedado por lei ou pelas regras exibidas na Plataforma.",
            "- O Cliente deve utilizar embalagem compatível e informar fragilidade, perecibilidade e necessidade de acondicionamento especial.",
            "O acondicionamento adequado, a declaração do peso bruto e dimensões, a escolha de veículo compatível e a segurança no carregamento e transporte são obrigatórios. As referências por veículo, exigências de embalagem, divisão de responsabilidades e procedimento de recusa estão descritos nas políticas de Entregas, Fretes e [Política de Itens Proibidos e Condições de Transporte](/legal/politica-de-transporte-e-mercadorias), com consulta rápida em [Padrões e Condições de Transporte](/padroes-de-transporte). A recusa deve ser justificada e eventuais cobranças seguem a Política de Cancelamentos e Reembolsos e a legislação aplicável.",
            "- A Plataforma poderá exigir fotografias na coleta ou entrega, código de segurança ou outro meio de confirmação de recebimento, conforme a modalidade e o fluxo habilitado.",
            "- Avaria aparente ou item divergente deve ser comunicado no ato do recebimento, com ressalva e evidências. Problemas que não pudessem ser identificados imediatamente poderão ser comunicados posteriormente conforme direitos legais aplicáveis.",
            "- Extravio ou não entrega deve ser comunicado assim que constatado e, preferencialmente, em até 24 horas da previsão de entrega.",
            "- A conclusão financeira de Entregas e Fretes ocorre após confirmação de recebimento, salvo contestação, fraude ou impedimento legal; o saldo elegível integra o repasse semanal, conforme cláusula 6.",
            "A responsabilidade será apurada conforme a causa e as normas aplicáveis. O Cliente responde por informações inexatas, embalagem inadequada e endereço incorreto na medida de sua responsabilidade; o Transportador, pela guarda, transporte e entrega conforme as obrigações legais e contratuais; e o ProntoAí, pelas responsabilidades que a lei lhe atribuir. Roubo, acidente, força maior, avaria, extravio e fraude serão analisados individualmente. Não há seguro próprio de carga, acidente ou serviço disponibilizado pelo ProntoAí atualmente, sem afastar obrigações legais, inclusive seguros obrigatórios do transportador quando aplicáveis.",
            "Na ausência do destinatário após a coleta, registre a chegada, tente contato e aguarde 10 minutos. Caso não seja possível entregar, a mercadoria não perecível deverá retornar ao remetente ou ser armazenada temporariamente mediante autorização; perecíveis deverão ser devolvidos quando viável ou descartados mediante autorização e registro, respeitadas as normas aplicáveis. Entrega em portaria ou a terceiro exige autorização e comprovação. Retorno ou deslocamento adicional necessário poderá ser cobrado do contratante quando cabível, previamente informado e sem dupla cobrança. Após coleta, cancelamento não extingue os deveres de guarda e destinação segura."
          ]
        },
        {
          "heading": "11. Geolocalização, comunicação e evidências",
          "paragraphs": [
            "A geolocalização será utilizada para estimar distância e preço, identificar Parceiros disponíveis, distribuir solicitações próximas, confirmar chegada, acompanhar deslocamento, coleta, execução e entrega, prevenir fraude e resolver disputas. O acompanhamento vinculado à solicitação termina com sua conclusão ou cancelamento. Não há rastreamento ativo de profissional indisponível. Registros necessários poderão ser conservados conforme a Política de Privacidade.",
            "O destinatário poderá ser informado do status pelos canais operacionais disponibilizados, inclusive notificação no aplicativo quando cadastrado. Não há chat interno Cliente-Parceiro nem gravação de chamadas atualmente. O suporte recebe contestações e registros pertinentes por meio dos canais oficiais, e poderá enviar e-mails, notificações ou SMS conforme disponibilidade."
          ]
        },
        {
          "heading": "12. Avaliações e conteúdo do usuário",
          "paragraphs": [
            "Cliente e Parceiro poderão avaliar a experiência após conclusão. Avaliações de profissionais poderão ser exibidas publicamente na Plataforma; avaliações de Clientes terão finalidade interna e acesso conforme permissões. Devem retratar experiência real, sem discriminação, ameaça, fraude, informação pessoal desnecessária ou conteúdo ilícito. O usuário concede licença não exclusiva e gratuita para exibir e moderar conteúdo na Plataforma; uso institucional identificável depende de autorização específica, ressalvados dados anonimizados. Conteúdo inadequado poderá ser removido, com revisão pelo suporte. Fotografias de portfólio não devem conter dados de contato indevidos."
          ]
        },
        {
          "heading": "13. Condutas proibidas e prevenção a fraude",
          "paragraphs": [
            "- Usar conta falsa, documento adulterado, identidade alheia ou meio de pagamento não autorizado.",
            "- Manipular localização, avaliações, propostas, cancelamentos, evidências ou mecanismos de distribuição.",
            "- Solicitar ou transportar item proibido; praticar assédio, discriminação, violência, ameaça ou atividade ilícita.",
            "- Tentar acessar sistemas, dados ou contas sem autorização, introduzir código malicioso ou explorar vulnerabilidade.",
            "- Contornar cobranças da Plataforma ou deslocar artificialmente uma contratação iniciada nela para evitar comissão, durante a solicitação ativa ou conforme regra específica destacada.",
            "- Copiar, vender, extrair em massa ou utilizar dados da Plataforma para finalidade incompatível."
          ]
        },
        {
          "heading": "14. Suspensão, bloqueio e encerramento",
          "paragraphs": [
            "O ProntoAí poderá advertir, limitar, suspender ou encerrar contas em caso de risco à segurança, fraude, infração legal ou contratual, documento inválido, reclamações graves ou repetidas, ordem de autoridade ou necessidade de proteção da comunidade. Medidas urgentes poderão ser adotadas antes da manifestação; quando cabível, o usuário será informado dos fundamentos gerais e poderá pedir revisão.",
            "O usuário poderá solicitar o encerramento da conta e a exclusão de seus dados pelo aplicativo ou canal de privacidade. A solicitação de encerramento será processada em até 15 dias, preservadas obrigações pendentes, transações, registros legais e demais hipóteses de conservação autorizadas. Restrições de novas solicitações em dinheiro por comissão pendente seguem a cláusula 6, sem prejuízo do acesso às modalidades eletrônicas, ressalvadas outras medidas justificadas."
          ]
        },
        {
          "heading": "15. Disponibilidade, propriedade intelectual e terceiros",
          "paragraphs": [
            "O ProntoAí buscará disponibilidade e segurança razoáveis, mas poderá realizar manutenção e não garante operação ininterrupta ou ausência absoluta de falhas. Indisponibilidade não autoriza cobrança por serviço não prestado. Marcas, software, interfaces, bases, textos e demais ativos pertencem ao ProntoAí ou a licenciantes. É concedida licença pessoal, limitada, revogável e não transferível para uso regular da Plataforma.",
            "Serviços de mapas, pagamentos, hospedagem, comunicação e outros recursos necessários poderão ser fornecidos por terceiros sujeitos a condições próprias. O ProntoAí selecionará fornecedores e celebrará instrumentos compatíveis com a legislação, preservadas as responsabilidades legais de cada envolvido."
          ]
        },
        {
          "heading": "16. Responsabilidades e limites legais",
          "paragraphs": [
            "Cada usuário responde por seus atos, informações, propostas, execução, veículos, equipamentos, tributos e danos que causar. O ProntoAí poderá cooperar na apuração e oferecer mecanismos de suporte, sem assumir automaticamente a obrigação principal do Parceiro.",
            "O ProntoAí não responderá por dano decorrente de culpa exclusiva do usuário ou de terceiro, informação falsa, embalagem inadequada, item proibido, caso fortuito externo ou uso incompatível, quando comprovada a ruptura do nexo causal. Qualquer limitação será aplicada apenas na extensão permitida pela lei e não alcança dolo, culpa grave, violação de dados imputável, dever legal de indenizar ou direitos inderrogáveis do consumidor."
          ]
        },
        {
          "heading": "17. Atendimento, reclamações e cooperação",
          "paragraphs": [
            "Atendimento: aplicativo e suporte@prontoaiapp.com.br; site www.prontoaiapp.com.br. O usuário deve informar a identificação da solicitação e preservar evidências. O ProntoAí poderá compartilhar informações com autoridades, processadores e partes envolvidas quando necessário e permitido por lei. As demandas do consumidor serão respondidas em até 5 dias, observados prazos legais específicos."
          ]
        },
        {
          "heading": "18. Alterações destes Termos",
          "paragraphs": [
            "Alterações materiais serão comunicadas por notificação no aplicativo, e-mail ou outro canal adequado. Quando necessário, será solicitado novo aceite contratual. O texto vigente e a data de atualização ficarão disponíveis na Plataforma. Transações já formadas permanecem regidas pelas condições exibidas na contratação, salvo disposição legal ou alteração mais favorável."
          ]
        },
        {
          "heading": "19. Lei aplicável e solução de conflitos",
          "paragraphs": [
            "Aplicam-se as leis brasileiras. As partes buscarão solução pelos canais do ProntoAí e pelos meios públicos de defesa do consumidor. Fica assegurado ao consumidor ajuizar demanda em seu domicílio quando a lei assim permitir. Para relações sem natureza de consumo e quando válida a eleição, fica eleito o foro da Comarca de Peruíbe/SP, ressalvadas competências legais."
          ]
        },
        {
          "heading": "Referências legais e regulatórias",
          "paragraphs": [
            "- Lei nº 8.078/1990 - Código de Defesa do Consumidor.",
            "- Lei nº 10.406/2002 - Código Civil.",
            "- Lei nº 12.965/2014 - Marco Civil da Internet e Decreto nº 8.771/2016.",
            "- Lei nº 13.709/2018 - Lei Geral de Proteção de Dados Pessoais (LGPD).",
            "- Decreto nº 7.962/2013 - contratação no comércio eletrônico.",
            "- Resolução CD/ANPD nº 15/2024 - comunicação de incidentes de segurança.",
            "- Resolução CD/ANPD nº 18/2024 - atuação do encarregado pelo tratamento de dados pessoais.",
            "- Resolução CD/ANPD nº 19/2024 - transferência internacional de dados pessoais.",
            "- Guia Orientativo da ANPD sobre Legítimo Interesse (2024)."
          ]
        }
      ]
    },
    {
      "version": "3.1",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estes Termos formam contrato de adesão entre o usuário e o ProntoAí. As regras específicas apresentadas antes de cada contratação, inclusive preço, deslocamento, cancelamento e prazo, integram estes Termos."
          ]
        },
        {
          "heading": "1. Identificação e aceite",
          "paragraphs": [
            "Estes Termos regulam o acesso e o uso da plataforma ProntoAí, disponibilizada por PRONTOAÍ SOLUÇÕES TECNOLÓGICAS LTDA., inscrita no CNPJ sob nº 66.534.635/0001-87, com sede em Rua Maria Ferreira de Araújo, nº 150, Vila Romar, Peruíbe/SP, CEP 11771-328, doravante “ProntoAí” ou “Plataforma”.",
            "O cadastro e o uso da Plataforma dependem da concordância livre, informada e inequívoca com estes Termos e as condições específicas aplicáveis ao perfil, disponibilizadas previamente, e da ciência da Política de Privacidade. Consentimentos relativos a dados pessoais, quando necessários, serão solicitados separadamente. O ProntoAí manterá registro da versão aceita, data, hora e identificadores técnicos aplicáveis. Cada contratação dependerá de confirmação dos elementos essenciais da transação. Os documentos complementares da Central Jurídica integram estes Termos na medida em que sejam aplicáveis e disponibilizados antes do aceite, sem afastar direitos legais.",
            "A Plataforma é destinada exclusivamente a pessoas com 18 anos ou mais e a representantes de pessoas jurídicas com poderes para vinculá-las. Quem utilizar conta empresarial declara possuir autorização suficiente."
          ]
        },
        {
          "heading": "2. Definições",
          "paragraphs": [
            "| Termo | Significado |",
            "| --- | --- |",
            "| Cliente | Pessoa que solicita e contrata serviço, entrega, frete ou mudança. |",
            "| Profissional | Prestador independente que oferece e executa serviços profissionais. |",
            "| Transportador | Entregador ou motorista independente responsável por entrega, frete ou mudança. |",
            "| Empresa usuária do Operation OPs | Empresa que utiliza entrega sob demanda, venda com entrega ou gestão de equipes (Operation OPs). |",
            "| Comércio parceiro | Estabelecimento que solicita entregas sob demanda ou vende produtos por descrição, com entrega própria ou intermediada. |",
            "| Parceiro | Profissional, transportador, empresa ou comércio cadastrado, conforme o contexto. |",
            "| Solicitação | Pedido criado pelo Cliente com descrição, local, preço de referência ou calculado e demais condições. |",
            "| Taxa de deslocamento | Valor calculado por quilômetro e informado antes da contratação. |",
            "| Garantia operacional | Retenção de 48 horas completas em Serviços pagos eletronicamente, contadas do registro da conclusão; não constitui seguro. |",
            "| Preço de referência | Valor indicativo exibido pela Plataforma para cada categoria, utilizado como ponto de partida da negociação, sem vincular o Parceiro. |",
            "| Multiplicador de demanda | Fator aplicado ao preço de referência em períodos de alta demanda, calculado por critérios objetivos e informado ao Cliente antes da contratação. |",
            "| Comanda | Registro, durante o atendimento, de serviços adicionais propostos pelo Profissional, sujeitos à aprovação individual do Cliente na Plataforma. |",
            "| Colaborador vinculado | Pessoa vinculada à empresa no Operation OPs, com permissões e solicitações administradas pela empresa. |"
          ]
        },
        {
          "heading": "3. O que é o ProntoAí e qual é o seu papel",
          "paragraphs": [
            "O ProntoAí fornece infraestrutura tecnológica para aproximar Clientes e Parceiros independentes, organizar solicitações, permitir propostas e contrapropostas, registrar o aceite, viabilizar geolocalização, acompanhar a execução, processar pagamentos por instituição parceira, registrar evidências, avaliações, cancelamentos e contestações.",
            "O ProntoAí não executa diretamente os serviços, entregas, fretes ou mudanças, não fornece mão de obra própria, não controla a jornada, método de execução ou exclusividade dos Parceiros independentes e não garante demanda mínima, renda ou volume de solicitações. Cada Parceiro decide quando estar disponível e se aceita a solicitação; poderá negociar o preço nas modalidades habilitadas. Na Gestão de Equipes, a empresa contratante administra e distribui atividades aos seus colaboradores e responde pelas obrigações decorrentes dessa relação, sem prejuízo da legislação aplicável.",
            "A recusa ou a ausência de resposta a uma solicitação não gera penalidade, rebaixamento ou bloqueio. Indicadores como taxa de aceite e tempo de resposta têm finalidade exclusivamente informativa e operacional e não são utilizados como critério de punição, ressalvadas as medidas da cláusula 14 por fraude, risco ou conduta proibida.",
            "A independência do Parceiro não afasta direitos obrigatórios do Cliente nem responsabilidades que a lei atribua ao ProntoAí em razão de atos próprios. Nenhuma cláusula destes Termos deve ser interpretada como renúncia antecipada a direito indisponível."
          ]
        },
        {
          "heading": "4. Cadastro, verificação e segurança da conta",
          "paragraphs": [
            "O usuário deve fornecer informações verdadeiras, completas e atualizadas, manter a confidencialidade de suas credenciais e comunicar imediatamente uso indevido. É proibido compartilhar, vender, alugar ou criar contas falsas, duplicadas ou em nome de terceiros sem autorização.",
            "- Profissionais: documento de identificação, fotografia atual, comprovante de residência e, quando disponível, certificado profissionalizante.",
            "- Transportadores: documento de identificação, CNH válida e documento do veículo compatível com a atividade.",
            "- Empresas usuárias do Operation OPs: CNPJ, identificação do representante e documentação dos colaboradores vinculados.",
            "- Comércios que usam somente entrega sob demanda poderão ter procedimento simplificado; o ProntoAí poderá solicitar informações adicionais para prevenção a fraude e cumprimento legal.",
            "Parceiros deverão informar no cadastro seu enquadramento (pessoa física, microempreendedor individual ou pessoa jurídica) e manter atualizados os dados necessários à emissão de documento fiscal e ao recebimento dos valores pelo processador de pagamentos.",
            "O cadastro estará sujeito à validação e aprovação automatizadas pela Plataforma, em até 24 horas, desde que as informações e os documentos fornecidos estejam completos e regulares. Poderão ser solicitadas informações complementares; a aprovação não constitui garantia de idoneidade, qualificação, licença vigente ou resultado. Não há reconhecimento facial biométrico atualmente. Certificados poderão gerar selo informativo de qualificação.",
            "Para categorias que envolvam acesso a residências, guarda de bens ou contato direto com o Cliente, o ProntoAí poderá consultar antecedentes e fontes legítimas para avaliar segurança e integridade. A existência de registro não implica recusa automática: a análise deverá considerar pertinência com a atividade, natureza e gravidade, contexto, tempo transcorrido, riscos e informações adicionais, sem discriminação ilícita. O interessado poderá pedir revisão de decisão que produza efeito relevante."
          ]
        },
        {
          "heading": "5. Solicitação, preço e formação do contrato",
          "paragraphs": [
            "- O Cliente descreve a necessidade, informa local, condições e demais dados solicitados. Serviços podem ser imediatos, agendados ou emergenciais, conforme disponibilidade.",
            "- Nos módulos Serviços e Fretes, a Plataforma apresenta preço de referência e permite negociação livre entre Cliente e Parceiro, por propostas e contrapropostas, sem limite percentual de variação.",
            "- No módulo Entregas, o preço é calculado pela Plataforma. Na ausência de aceite, o Cliente poderá aumentar a oferta progressivamente em incrementos de 10%, mediante confirmação.",
            "- Nas modalidades empresariais de entrega sob demanda e venda com entrega, o preço do transporte intermediado é calculado pela Plataforma. O preço do produto é negociado entre Cliente e comércio.",
            "- Antes da confirmação, serão exibidos o preço final, o deslocamento quando discriminado, o multiplicador de demanda quando aplicável, demais cobranças e condições de cancelamento.",
            "- O contrato entre Cliente e Parceiro se forma com a confirmação final das condições essenciais e o aceite da solicitação, observado o fluxo de pagamento aplicável. O pagamento eletrônico depende de autorização ou confirmação pelo processador; o pagamento em dinheiro, quando habilitado, será realizado diretamente ao Parceiro.",
            "Em períodos de demanda elevada, a Plataforma poderá aplicar multiplicador ao preço de referência ou calculado, considerando fatores de oferta e procura, categoria, região e horário, sem uso de perfil individual do Cliente. O valor será informado antes da confirmação e não alterado unilateralmente após a contratação; acima do limite indicativo aplicável, dependerá de confirmação específica. O Cliente poderá recusar o valor e cancelar sem custo antes da contratação. A Plataforma poderá suspender o multiplicador em situações de calamidade ou emergência pública.",
            "Nos Serviços e Fretes, o Parceiro verifica a descrição e apresenta proposta própria ou aceita o valor de referência. Alterações de escopo, materiais, serviços adicionais registrados na Comanda ou condições exigem novo aceite claro do Cliente na Plataforma. Cobranças não informadas previamente são proibidas.",
            "ProntoAí Empresas (Operation OPs): a entrega sob demanda permite solicitar entregadores sem venda na Plataforma; a venda com entrega permite solicitar produto por descrição, sem catálogo, receber proposta do comércio, confirmar e pagar a compra, com entrega própria ou intermediada; a gestão de equipes permite à empresa vincular colaboradores, aceitar solicitações simultâneas, distribuí-las e acompanhar sua execução. Não se garante prioridade, volume de demandas ou disponibilidade. A empresa responde pelo produto, informações, estoque, preço, documentação fiscal e gestão dos colaboradores, observadas as responsabilidades legais de cada envolvido."
          ]
        },
        {
          "heading": "6. Pagamentos, comissões e documentos fiscais",
          "paragraphs": [
            "Os pagamentos eletrônicos são processados pelo Asaas. Os valores ficam sujeitos à retenção operacional e às condições de liberação, conciliação e estorno aplicáveis ao meio de pagamento. O ProntoAí organiza os repasses semanais aos Parceiros de todos os módulos, conforme calendário informado no aplicativo, descontadas as comissões, tarifas e pendências expressamente previstas. A liberação do valor para compor o saldo elegível não equivale à transferência bancária imediata. O ProntoAí não oferece conta ou carteira digital nem atua como instituição financeira. O processamento e a movimentação financeira observam o arranjo contratado com o Asaas e a legislação.",
            "O ProntoAí poderá cobrar comissões e tarifas previamente informadas. Na Gestão de Equipes, aplica-se mensalidade conforme o plano contratado, sem comissão adicional sobre os serviços executados pela equipe. Na entrega sob demanda e na venda com entrega, não há mensalidade específica da modalidade; poderão incidir taxas de transação e comissão pela entrega intermediada. Não há comissão sobre o produto vendido; quando o comércio utiliza entregador próprio, não incide comissão de entrega ProntoAí. Antecipações e repasses adicionais, quando disponíveis, poderão ser solicitados mediante tarifa informada previamente; mudanças nas condições de repasse serão comunicadas antes da vigência.",
            "Quando disponível, o pagamento em dinheiro é efetuado diretamente ao Profissional. Após a conclusão, será disponibilizado QR Code Pix para quitar a comissão devida ao ProntoAí em até 24 horas. Decorrido o prazo sem quitação, novas solicitações em dinheiro ficam indisponíveis, permanecendo disponíveis as de Pix e cartão. O Profissional autoriza o desconto da pendência comprovada dos créditos elegíveis antes do repasse semanal, limitado ao valor devido e registrado no extrato. A regularização restabelece a modalidade em dinheiro, ressalvadas outras restrições legítimas.",
            "O Parceiro é responsável por tributos, licenças, registros e emissão do documento fiscal ou recibo relativo ao serviço executado, conforme a legislação. O ProntoAí emitirá os documentos fiscais referentes às suas próprias comissões, mensalidades e receitas, quando exigíveis. O Parceiro compromete-se a emitir o documento fiscal no valor integral da operação e autoriza o ProntoAí a prestar às administrações tributárias as informações sobre operações realizadas por seu intermédio, na forma da legislação. Quando admitido pela legislação e mediante anuência do Parceiro, o ProntoAí poderá emitir o documento fiscal em nome dele."
          ]
        },
        {
          "heading": "7. Garantia operacional de 48 horas para serviços profissionais",
          "paragraphs": [
            "A Garantia Operacional ProntoAí aplica-se aos Serviços pagos eletronicamente pela Plataforma. A retenção dura 48 horas completas a partir do registro da conclusão do serviço, inclusive se o Cliente confirmar ou avaliar positivamente antes desse prazo. Na ausência de contestação, o valor torna-se elegível para o próximo repasse semanal, podendo o Profissional solicitar antecipação tarifada quando disponível. O prazo de garantia não é prazo de transferência bancária.",
            "Se houver reclamação dentro das 48 horas, o valor controvertido permanece retido até análise. O ProntoAí poderá solicitar fotografias, comprovantes e manifestações das partes. Confirmada falha de execução, poderá acionar o Profissional original para correção sem custo adicional, respeitada a escolha do consumidor entre as soluções legalmente cabíveis. Se houver recusa ou impossibilidade, poderá encaminhar novo profissional ou viabilizar restituição total ou parcial conforme análise. O novo atendimento poderá considerar o valor original e a taxa de deslocamento, com avaliação e formalização de eventual alteração pela Comanda. A correção de falha não poderá gerar cobrança adicional indevida ao Cliente. A parte interessada poderá pedir revisão pelo suporte.",
            "A Garantia Operacional não constitui seguro, não oferece cobertura securitária e não substitui garantias legais ou contratuais. Reclamações formuladas após 48 horas poderão ser analisadas conforme os direitos legais, inclusive vício oculto e fraude. Nos pagamentos em dinheiro diretamente ao Profissional, não existe retenção financeira nem mecanismo direto de estorno do valor recebido por ele na Plataforma. O ProntoAí poderá mediar conflitos, solicitar correção ou restituição e adotar medidas administrativas cabíveis, preservadas as responsabilidades legais de todos os envolvidos. Recomenda-se Pix ou cartão pela Plataforma para acesso ao mecanismo adicional de proteção financeira."
          ]
        },
        {
          "heading": "8. Cancelamento, ausência e não comparecimento",
          "paragraphs": [
            "- Sem aceite por profissional, ou antes da contratação confirmada: cancelamento gratuito.",
            "- Até quatro minutos após a contratação confirmada, sem início de deslocamento: gratuito. Após quatro minutos, antes do deslocamento, somente poderá incidir taxa se houver mobilização efetivamente comprovada: Serviços, 30% da taxa de deslocamento; Entregas, 15% do preço do transporte; Fretes, 5% do preço do transporte. Sem mobilização comprovada, não haverá cobrança.",
            "- Após deslocamento efetivamente iniciado, antes da execução ou coleta: Serviços, 100% da taxa de deslocamento previamente discriminada; Entregas e Fretes, 15% do preço do transporte. A etapa efetiva da solicitação prevalece sobre o tempo transcorrido, quando a cobrança for legalmente cabível.",
            "- Se o Profissional não comparecer ou cancelar injustificadamente, se houver falha da Plataforma, cobrança indevida ou duplicada, ausência de aceite ou hipótese legal de cancelamento sem ônus, não se aplica taxa ao Cliente. Poderá solicitar novo atendimento ou restituição devida, integral quando cabível.",
            "- Na ausência do Cliente no local do atendimento ou coleta, após chegada registrada, tentativa de contato e tolerância de 15 minutos em Serviços e 10 minutos em Entregas ou Fretes, poderá ser cobrada a taxa de deslocamento integral nos Serviços ou 30% do preço do transporte em Entregas e Fretes; o restante será restituído quando cabível.",
            "- Cancelamento após coleta ou durante transporte: Entregas e Fretes, 50% do preço do transporte, sujeito à proporcionalidade e à solução segura da carga. Durante execução de Serviços: valor proporcional ao trabalho efetivamente prestado e despesas autorizadas. Cancelamentos por risco, item proibido, condição insegura ou assédio serão analisados conforme responsabilidade e legislação.",
            "As taxas por etapa não são cumulativas e não incidem sobre o valor da mercadoria. Poderão compensar mobilização, deslocamento e tempo comprovados, de forma proporcional e previamente informada. Nos pagamentos via Pix ou cartão, as tarifas efetivamente cobradas e não restituídas pelo processador poderão integrar o cálculo do reembolso somente quando legalmente permitido e previamente informado. Antes do cancelamento, o Cliente terá acesso às cobranças aplicáveis e ao saldo a restituir. Não haverá desconto quando a lei garantir restituição integral, inclusive direito de arrependimento quando aplicável. O estorno será solicitado ao processador, e o prazo de crédito dependerá do meio de pagamento e da instituição. As condições específicas constam da Política de Cancelamentos e Reembolsos.",
            "Se o Parceiro desistir antes ou durante o deslocamento, o ProntoAí poderá reencaminhar a solicitação com prioridade, sem nova cobrança ao Cliente por desistência injustificada. Durante execução ou após coleta, o suporte coordena as alternativas de continuidade, devolução ou transferência autorizada; se inviável, haverá restituição total ou parcial conforme execução e direitos legais."
          ]
        },
        {
          "heading": "9. Regras de serviços profissionais",
          "paragraphs": [
            "- O Cliente deve descrever corretamente o serviço, informar endereço completo, inclusive número, fornecer acesso seguro ao local, indicar se possui material ou precisa de orientação e informar riscos relevantes. A Plataforma poderá solicitar fotografias e demais informações necessárias ao orçamento.",
            "- O Profissional deve atuar com diligência, segurança, ferramentas adequadas e autorizações exigidas para a categoria.",
            "- Materiais fornecidos pelo Cliente são de sua responsabilidade quanto à qualidade e adequação, ressalvado o dever de orientação do Profissional. O Profissional responde pelos materiais que fornecer e pelos danos decorrentes de instalação inadequada; o comércio vendedor responde pelo produto vendido nos termos da lei. Materiais ou serviços adicionais exigem orçamento e aprovação prévia pela Comanda, inclusive pagamento pela Plataforma quando aplicável.",
            "- O Profissional responde pela execução, qualidade, danos causados por dolo ou culpa e obrigações fiscais e profissionais, sem prejuízo de responsabilidades legais de outros envolvidos.",
            "- O Cliente deve inspecionar o resultado quando possível, confirmar a conclusão somente após a execução e preservar evidências de eventual problema."
          ]
        },
        {
          "heading": "10. Entregas, fretes e mudanças",
          "paragraphs": [
            "O Cliente declara conteúdo, quantidade, peso, dimensões, valor e cuidados necessários, escolhe veículo compatível e fornece endereços completos e contatos corretos. Recomenda-se valor de mercadoria de até R$ 500,00 em Entregas e R$ 1.000,00 em Fretes, independentemente do veículo. São recomendações de segurança, não limites de contratação ou indenização. A ausência de limite geral não autoriza excesso de peso, dimensão incompatível, infração de trânsito ou transporte sem licença. O Transportador pode recusar carga inadequada, perigosa, divergente ou incompatível com o veículo.",
            "- São proibidos itens ilícitos, roubados, perigosos sem autorização, explosivos, armas ou munições sem autorização, drogas ilícitas, valores ou documentos cuja circulação seja proibida e qualquer item vedado por lei ou pelas regras exibidas na Plataforma.",
            "- O Cliente deve utilizar embalagem compatível e informar fragilidade, perecibilidade e necessidade de acondicionamento especial.",
            "- A Plataforma poderá exigir fotografias na coleta ou entrega, código de segurança ou outro meio de confirmação de recebimento, conforme a modalidade e o fluxo habilitado.",
            "- Avaria aparente ou item divergente deve ser comunicado no ato do recebimento, com ressalva e evidências. Problemas que não pudessem ser identificados imediatamente poderão ser comunicados posteriormente conforme direitos legais aplicáveis.",
            "- Extravio ou não entrega deve ser comunicado assim que constatado e, preferencialmente, em até 24 horas da previsão de entrega.",
            "- A conclusão financeira de Entregas e Fretes ocorre após confirmação de recebimento, salvo contestação, fraude ou impedimento legal; o saldo elegível integra o repasse semanal, conforme cláusula 6.",
            "A responsabilidade será apurada conforme a causa e as normas aplicáveis. O Cliente responde por informações inexatas, embalagem inadequada e endereço incorreto na medida de sua responsabilidade; o Transportador, pela guarda, transporte e entrega conforme as obrigações legais e contratuais; e o ProntoAí, pelas responsabilidades que a lei lhe atribuir. Roubo, acidente, força maior, avaria, extravio e fraude serão analisados individualmente. Não há seguro próprio de carga, acidente ou serviço disponibilizado pelo ProntoAí atualmente, sem afastar obrigações legais, inclusive seguros obrigatórios do transportador quando aplicáveis.",
            "Na ausência do destinatário após a coleta, registre a chegada, tente contato e aguarde 10 minutos. Caso não seja possível entregar, a mercadoria não perecível deverá retornar ao remetente ou ser armazenada temporariamente mediante autorização; perecíveis deverão ser devolvidos quando viável ou descartados mediante autorização e registro, respeitadas as normas aplicáveis. Entrega em portaria ou a terceiro exige autorização e comprovação. Retorno ou deslocamento adicional necessário poderá ser cobrado do contratante quando cabível, previamente informado e sem dupla cobrança. Após coleta, cancelamento não extingue os deveres de guarda e destinação segura."
          ]
        },
        {
          "heading": "11. Geolocalização, comunicação e evidências",
          "paragraphs": [
            "A geolocalização será utilizada para estimar distância e preço, identificar Parceiros disponíveis, distribuir solicitações próximas, confirmar chegada, acompanhar deslocamento, coleta, execução e entrega, prevenir fraude e resolver disputas. O acompanhamento vinculado à solicitação termina com sua conclusão ou cancelamento. Não há rastreamento ativo de profissional indisponível. Registros necessários poderão ser conservados conforme a Política de Privacidade.",
            "O destinatário poderá ser informado do status pelos canais operacionais disponibilizados, inclusive notificação no aplicativo quando cadastrado. Não há chat interno Cliente-Parceiro nem gravação de chamadas atualmente. O suporte recebe contestações e registros pertinentes por meio dos canais oficiais, e poderá enviar e-mails, notificações ou SMS conforme disponibilidade."
          ]
        },
        {
          "heading": "12. Avaliações e conteúdo do usuário",
          "paragraphs": [
            "Cliente e Parceiro poderão avaliar a experiência após conclusão. Avaliações de profissionais poderão ser exibidas publicamente na Plataforma; avaliações de Clientes terão finalidade interna e acesso conforme permissões. Devem retratar experiência real, sem discriminação, ameaça, fraude, informação pessoal desnecessária ou conteúdo ilícito. O usuário concede licença não exclusiva e gratuita para exibir e moderar conteúdo na Plataforma; uso institucional identificável depende de autorização específica, ressalvados dados anonimizados. Conteúdo inadequado poderá ser removido, com revisão pelo suporte. Fotografias de portfólio não devem conter dados de contato indevidos."
          ]
        },
        {
          "heading": "13. Condutas proibidas e prevenção a fraude",
          "paragraphs": [
            "- Usar conta falsa, documento adulterado, identidade alheia ou meio de pagamento não autorizado.",
            "- Manipular localização, avaliações, propostas, cancelamentos, evidências ou mecanismos de distribuição.",
            "- Solicitar ou transportar item proibido; praticar assédio, discriminação, violência, ameaça ou atividade ilícita.",
            "- Tentar acessar sistemas, dados ou contas sem autorização, introduzir código malicioso ou explorar vulnerabilidade.",
            "- Contornar cobranças da Plataforma ou deslocar artificialmente uma contratação iniciada nela para evitar comissão, durante a solicitação ativa ou conforme regra específica destacada.",
            "- Copiar, vender, extrair em massa ou utilizar dados da Plataforma para finalidade incompatível."
          ]
        },
        {
          "heading": "14. Suspensão, bloqueio e encerramento",
          "paragraphs": [
            "O ProntoAí poderá advertir, limitar, suspender ou encerrar contas em caso de risco à segurança, fraude, infração legal ou contratual, documento inválido, reclamações graves ou repetidas, ordem de autoridade ou necessidade de proteção da comunidade. Medidas urgentes poderão ser adotadas antes da manifestação; quando cabível, o usuário será informado dos fundamentos gerais e poderá pedir revisão.",
            "O usuário poderá solicitar o encerramento da conta e a exclusão de seus dados pelo aplicativo ou canal de privacidade. A solicitação de encerramento será processada em até 15 dias, preservadas obrigações pendentes, transações, registros legais e demais hipóteses de conservação autorizadas. Restrições de novas solicitações em dinheiro por comissão pendente seguem a cláusula 6, sem prejuízo do acesso às modalidades eletrônicas, ressalvadas outras medidas justificadas."
          ]
        },
        {
          "heading": "15. Disponibilidade, propriedade intelectual e terceiros",
          "paragraphs": [
            "O ProntoAí buscará disponibilidade e segurança razoáveis, mas poderá realizar manutenção e não garante operação ininterrupta ou ausência absoluta de falhas. Indisponibilidade não autoriza cobrança por serviço não prestado. Marcas, software, interfaces, bases, textos e demais ativos pertencem ao ProntoAí ou a licenciantes. É concedida licença pessoal, limitada, revogável e não transferível para uso regular da Plataforma.",
            "Serviços de mapas, pagamentos, hospedagem, comunicação e outros recursos necessários poderão ser fornecidos por terceiros sujeitos a condições próprias. O ProntoAí selecionará fornecedores e celebrará instrumentos compatíveis com a legislação, preservadas as responsabilidades legais de cada envolvido."
          ]
        },
        {
          "heading": "16. Responsabilidades e limites legais",
          "paragraphs": [
            "Cada usuário responde por seus atos, informações, propostas, execução, veículos, equipamentos, tributos e danos que causar. O ProntoAí poderá cooperar na apuração e oferecer mecanismos de suporte, sem assumir automaticamente a obrigação principal do Parceiro.",
            "O ProntoAí não responderá por dano decorrente de culpa exclusiva do usuário ou de terceiro, informação falsa, embalagem inadequada, item proibido, caso fortuito externo ou uso incompatível, quando comprovada a ruptura do nexo causal. Qualquer limitação será aplicada apenas na extensão permitida pela lei e não alcança dolo, culpa grave, violação de dados imputável, dever legal de indenizar ou direitos inderrogáveis do consumidor."
          ]
        },
        {
          "heading": "17. Atendimento, reclamações e cooperação",
          "paragraphs": [
            "Atendimento: aplicativo e suporte@prontoaiapp.com.br; site www.prontoaiapp.com.br. O usuário deve informar a identificação da solicitação e preservar evidências. O ProntoAí poderá compartilhar informações com autoridades, processadores e partes envolvidas quando necessário e permitido por lei. As demandas do consumidor serão respondidas em até 5 dias, observados prazos legais específicos."
          ]
        },
        {
          "heading": "18. Alterações destes Termos",
          "paragraphs": [
            "Alterações materiais serão comunicadas por notificação no aplicativo, e-mail ou outro canal adequado. Quando necessário, será solicitado novo aceite contratual. O texto vigente e a data de atualização ficarão disponíveis na Plataforma. Transações já formadas permanecem regidas pelas condições exibidas na contratação, salvo disposição legal ou alteração mais favorável."
          ]
        },
        {
          "heading": "19. Lei aplicável e solução de conflitos",
          "paragraphs": [
            "Aplicam-se as leis brasileiras. As partes buscarão solução pelos canais do ProntoAí e pelos meios públicos de defesa do consumidor. Fica assegurado ao consumidor ajuizar demanda em seu domicílio quando a lei assim permitir. Para relações sem natureza de consumo e quando válida a eleição, fica eleito o foro da Comarca de Peruíbe/SP, ressalvadas competências legais."
          ]
        },
        {
          "heading": "Referências legais e regulatórias",
          "paragraphs": [
            "- Lei nº 8.078/1990 - Código de Defesa do Consumidor.",
            "- Lei nº 10.406/2002 - Código Civil.",
            "- Lei nº 12.965/2014 - Marco Civil da Internet e Decreto nº 8.771/2016.",
            "- Lei nº 13.709/2018 - Lei Geral de Proteção de Dados Pessoais (LGPD).",
            "- Decreto nº 7.962/2013 - contratação no comércio eletrônico.",
            "- Resolução CD/ANPD nº 15/2024 - comunicação de incidentes de segurança.",
            "- Resolução CD/ANPD nº 18/2024 - atuação do encarregado pelo tratamento de dados pessoais.",
            "- Resolução CD/ANPD nº 19/2024 - transferência internacional de dados pessoais.",
            "- Guia Orientativo da ANPD sobre Legítimo Interesse (2024)."
          ]
        }
      ]
    },
    {
      "version": "3.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estes Termos formam contrato de adesão entre o usuário e o ProntoAí. As regras específicas apresentadas antes de cada contratação, inclusive preço, deslocamento, cancelamento e prazo, integram estes Termos."
          ]
        },
        {
          "heading": "1. Identificação e aceite",
          "paragraphs": [
            "Estes Termos regulam o acesso e o uso da plataforma ProntoAí, disponibilizada por PRONTOAÍ SOLUÇÕES TECNOLÓGICAS LTDA., inscrita no CNPJ sob nº 66.534.635/0001-87, com sede em Rua Maria Ferreira de Araújo, nº 150, Vila Romar, Peruíbe/SP, CEP 11771-328, doravante “ProntoAí” ou “Plataforma”.",
            "O cadastro e o uso da Plataforma dependem da concordância livre, informada e inequívoca com estes Termos e as condições específicas aplicáveis ao perfil, disponibilizadas previamente, e da ciência da Política de Privacidade. Consentimentos relativos a dados pessoais, quando necessários, serão solicitados separadamente. O ProntoAí manterá registro da versão aceita, data, hora e identificadores técnicos aplicáveis. Cada contratação dependerá de confirmação dos elementos essenciais da transação. Os documentos complementares da Central Jurídica integram estes Termos na medida em que sejam aplicáveis e disponibilizados antes do aceite, sem afastar direitos legais.",
            "A Plataforma é destinada exclusivamente a pessoas com 18 anos ou mais e a representantes de pessoas jurídicas com poderes para vinculá-las. Quem utilizar conta empresarial declara possuir autorização suficiente."
          ]
        },
        {
          "heading": "2. Definições",
          "paragraphs": [
            "| Termo | Significado |",
            "| --- | --- |",
            "| Cliente | Pessoa que solicita e contrata serviço, entrega, frete ou mudança. |",
            "| Profissional | Prestador independente que oferece e executa serviços profissionais. |",
            "| Transportador | Entregador ou motorista independente responsável por entrega, frete ou mudança. |",
            "| Empresa B2B | Empresa que utiliza entrega sob demanda, venda com entrega ou gestão de equipes (Operation). |",
            "| Comércio parceiro | Estabelecimento que solicita entregas sob demanda ou vende produtos por descrição, com entrega própria ou intermediada. |",
            "| Parceiro | Profissional, transportador, empresa ou comércio cadastrado, conforme o contexto. |",
            "| Solicitação | Pedido criado pelo Cliente com descrição, local, preço de referência ou calculado e demais condições. |",
            "| Taxa de deslocamento | Valor calculado por quilômetro e informado antes da contratação. |",
            "| Garantia operacional | Retenção de 48 horas completas em Serviços pagos eletronicamente, contadas do registro da conclusão; não constitui seguro. |",
            "| Preço de referência | Valor indicativo exibido pela Plataforma para cada categoria, utilizado como ponto de partida da negociação, sem vincular o Parceiro. |",
            "| Multiplicador de demanda | Fator aplicado ao preço de referência em períodos de alta demanda, calculado por critérios objetivos e informado ao Cliente antes da contratação. |",
            "| Comanda | Registro, durante o atendimento, de serviços adicionais propostos pelo Profissional, sujeitos à aprovação individual do Cliente na Plataforma. |",
            "| Colaborador vinculado | Pessoa vinculada à empresa no Operation, com permissões e solicitações administradas pela empresa. |"
          ]
        },
        {
          "heading": "3. O que é o ProntoAí e qual é o seu papel",
          "paragraphs": [
            "O ProntoAí fornece infraestrutura tecnológica para aproximar Clientes e Parceiros independentes, organizar solicitações, permitir propostas e contrapropostas, registrar o aceite, viabilizar geolocalização, acompanhar a execução, processar pagamentos por instituição parceira, registrar evidências, avaliações, cancelamentos e contestações.",
            "O ProntoAí não executa diretamente os serviços, entregas, fretes ou mudanças, não fornece mão de obra própria, não controla a jornada, método de execução ou exclusividade dos Parceiros independentes e não garante demanda mínima, renda ou volume de solicitações. Cada Parceiro decide quando estar disponível e se aceita a solicitação; poderá negociar o preço nas modalidades habilitadas. Na Gestão de Equipes, a empresa contratante administra e distribui atividades aos seus colaboradores e responde pelas obrigações decorrentes dessa relação, sem prejuízo da legislação aplicável.",
            "A recusa ou a ausência de resposta a uma solicitação não gera penalidade, rebaixamento ou bloqueio. Indicadores como taxa de aceite e tempo de resposta têm finalidade exclusivamente informativa e operacional e não são utilizados como critério de punição, ressalvadas as medidas da cláusula 14 por fraude, risco ou conduta proibida.",
            "A independência do Parceiro não afasta direitos obrigatórios do Cliente nem responsabilidades que a lei atribua ao ProntoAí em razão de atos próprios. Nenhuma cláusula destes Termos deve ser interpretada como renúncia antecipada a direito indisponível."
          ]
        },
        {
          "heading": "4. Cadastro, verificação e segurança da conta",
          "paragraphs": [
            "O usuário deve fornecer informações verdadeiras, completas e atualizadas, manter a confidencialidade de suas credenciais e comunicar imediatamente uso indevido. É proibido compartilhar, vender, alugar ou criar contas falsas, duplicadas ou em nome de terceiros sem autorização.",
            "- Profissionais: documento de identificação, fotografia atual, comprovante de residência e, quando disponível, certificado profissionalizante.",
            "- Transportadores: documento de identificação, CNH válida e documento do veículo compatível com a atividade.",
            "- Empresas B2B: CNPJ, identificação do representante e documentação dos colaboradores vinculados.",
            "- Comércios que usam somente entrega sob demanda poderão ter procedimento simplificado; o ProntoAí poderá solicitar informações adicionais para prevenção a fraude e cumprimento legal.",
            "Parceiros deverão informar no cadastro seu enquadramento (pessoa física, microempreendedor individual ou pessoa jurídica) e manter atualizados os dados necessários à emissão de documento fiscal e ao recebimento dos valores pelo processador de pagamentos.",
            "O cadastro estará sujeito à validação e aprovação automatizadas pela Plataforma, em até 24 horas, desde que as informações e os documentos fornecidos estejam completos e regulares. Poderão ser solicitadas informações complementares; a aprovação não constitui garantia de idoneidade, qualificação, licença vigente ou resultado. Não há reconhecimento facial biométrico atualmente. Certificados poderão gerar selo informativo de qualificação.",
            "Para categorias que envolvam acesso a residências, guarda de bens ou contato direto com o Cliente, o ProntoAí poderá consultar antecedentes e fontes legítimas para avaliar segurança e integridade. A existência de registro não implica recusa automática: a análise deverá considerar pertinência com a atividade, natureza e gravidade, contexto, tempo transcorrido, riscos e informações adicionais, sem discriminação ilícita. O interessado poderá pedir revisão de decisão que produza efeito relevante."
          ]
        },
        {
          "heading": "5. Solicitação, preço e formação do contrato",
          "paragraphs": [
            "- O Cliente descreve a necessidade, informa local, condições e demais dados solicitados. Serviços podem ser imediatos, agendados ou emergenciais, conforme disponibilidade.",
            "- Nos módulos Serviços e Fretes, a Plataforma apresenta preço de referência e permite negociação livre entre Cliente e Parceiro, por propostas e contrapropostas, sem limite percentual de variação.",
            "- No módulo Entregas, o preço é calculado pela Plataforma. Na ausência de aceite, o Cliente poderá aumentar a oferta progressivamente em incrementos de 10%, mediante confirmação.",
            "- Nas modalidades empresariais de entrega sob demanda e venda com entrega, o preço do transporte intermediado é calculado pela Plataforma. O preço do produto é negociado entre Cliente e comércio.",
            "- Antes da confirmação, serão exibidos o preço final, o deslocamento quando discriminado, o multiplicador de demanda quando aplicável, demais cobranças e condições de cancelamento.",
            "- O contrato entre Cliente e Parceiro se forma com a confirmação final das condições essenciais e o aceite da solicitação, observado o fluxo de pagamento aplicável. O pagamento eletrônico depende de autorização ou confirmação pelo processador; o pagamento em dinheiro, quando habilitado, será realizado diretamente ao Parceiro.",
            "Em períodos de demanda elevada, a Plataforma poderá aplicar multiplicador ao preço de referência ou calculado, considerando fatores de oferta e procura, categoria, região e horário, sem uso de perfil individual do Cliente. O valor será informado antes da confirmação e não alterado unilateralmente após a contratação; acima do limite indicativo aplicável, dependerá de confirmação específica. O Cliente poderá recusar o valor e cancelar sem custo antes da contratação. A Plataforma poderá suspender o multiplicador em situações de calamidade ou emergência pública.",
            "Nos Serviços e Fretes, o Parceiro verifica a descrição e apresenta proposta própria ou aceita o valor de referência. Alterações de escopo, materiais, serviços adicionais registrados na Comanda ou condições exigem novo aceite claro do Cliente na Plataforma. Cobranças não informadas previamente são proibidas.",
            "ProntoAí Empresas (Operation B2B): a entrega sob demanda permite solicitar entregadores sem venda na Plataforma; a venda com entrega permite solicitar produto por descrição, sem catálogo, receber proposta do comércio, confirmar e pagar a compra, com entrega própria ou intermediada; a gestão de equipes permite à empresa vincular colaboradores, aceitar solicitações simultâneas, distribuí-las e acompanhar sua execução. Não se garante prioridade, volume de demandas ou disponibilidade. A empresa responde pelo produto, informações, estoque, preço, documentação fiscal e gestão dos colaboradores, observadas as responsabilidades legais de cada envolvido."
          ]
        },
        {
          "heading": "6. Pagamentos, comissões e documentos fiscais",
          "paragraphs": [
            "Os pagamentos eletrônicos são processados pelo Asaas. Os valores ficam sujeitos à retenção operacional e às condições de liberação, conciliação e estorno aplicáveis ao meio de pagamento. O ProntoAí organiza os repasses semanais aos Parceiros de todos os módulos, conforme calendário informado no aplicativo, descontadas as comissões, tarifas e pendências expressamente previstas. A liberação do valor para compor o saldo elegível não equivale à transferência bancária imediata. O ProntoAí não oferece conta ou carteira digital nem atua como instituição financeira. O processamento e a movimentação financeira observam o arranjo contratado com o Asaas e a legislação.",
            "O ProntoAí poderá cobrar comissões e tarifas previamente informadas. Na Gestão de Equipes, aplica-se mensalidade conforme o plano contratado, sem comissão adicional sobre os serviços executados pela equipe. Na entrega sob demanda e na venda com entrega, não há mensalidade específica da modalidade; poderão incidir taxas de transação e comissão pela entrega intermediada. Não há comissão sobre o produto vendido; quando o comércio utiliza entregador próprio, não incide comissão de entrega ProntoAí. Antecipações e repasses adicionais, quando disponíveis, poderão ser solicitados mediante tarifa informada previamente; mudanças nas condições de repasse serão comunicadas antes da vigência.",
            "Quando disponível, o pagamento em dinheiro é efetuado diretamente ao Profissional. Após a conclusão, será disponibilizado QR Code Pix para quitar a comissão devida ao ProntoAí em até 24 horas. Decorrido o prazo sem quitação, novas solicitações em dinheiro ficam indisponíveis, permanecendo disponíveis as de Pix e cartão. O Profissional autoriza o desconto da pendência comprovada dos créditos elegíveis antes do repasse semanal, limitado ao valor devido e registrado no extrato. A regularização restabelece a modalidade em dinheiro, ressalvadas outras restrições legítimas.",
            "O Parceiro é responsável por tributos, licenças, registros e emissão do documento fiscal ou recibo relativo ao serviço executado, conforme a legislação. O ProntoAí emitirá os documentos fiscais referentes às suas próprias comissões, mensalidades e receitas, quando exigíveis. O Parceiro compromete-se a emitir o documento fiscal no valor integral da operação e autoriza o ProntoAí a prestar às administrações tributárias as informações sobre operações realizadas por seu intermédio, na forma da legislação. Quando admitido pela legislação e mediante anuência do Parceiro, o ProntoAí poderá emitir o documento fiscal em nome dele."
          ]
        },
        {
          "heading": "7. Garantia operacional de 48 horas para serviços profissionais",
          "paragraphs": [
            "A Garantia Operacional ProntoAí aplica-se aos Serviços pagos eletronicamente pela Plataforma. A retenção dura 48 horas completas a partir do registro da conclusão do serviço, inclusive se o Cliente confirmar ou avaliar positivamente antes desse prazo. Na ausência de contestação, o valor torna-se elegível para o próximo repasse semanal, podendo o Profissional solicitar antecipação tarifada quando disponível. O prazo de garantia não é prazo de transferência bancária.",
            "Se houver reclamação dentro das 48 horas, o valor controvertido permanece retido até análise. O ProntoAí poderá solicitar fotografias, comprovantes e manifestações das partes. Confirmada falha de execução, poderá acionar o Profissional original para correção sem custo adicional, respeitada a escolha do consumidor entre as soluções legalmente cabíveis. Se houver recusa ou impossibilidade, poderá encaminhar novo profissional ou viabilizar restituição total ou parcial conforme análise. O novo atendimento poderá considerar o valor original e a taxa de deslocamento, com avaliação e formalização de eventual alteração pela Comanda. A correção de falha não poderá gerar cobrança adicional indevida ao Cliente. A parte interessada poderá pedir revisão pelo suporte.",
            "A Garantia Operacional não constitui seguro, não oferece cobertura securitária e não substitui garantias legais ou contratuais. Reclamações formuladas após 48 horas poderão ser analisadas conforme os direitos legais, inclusive vício oculto e fraude. Nos pagamentos em dinheiro diretamente ao Profissional, não existe retenção financeira nem mecanismo direto de estorno do valor recebido por ele na Plataforma. O ProntoAí poderá mediar conflitos, solicitar correção ou restituição e adotar medidas administrativas cabíveis, preservadas as responsabilidades legais de todos os envolvidos. Recomenda-se Pix ou cartão pela Plataforma para acesso ao mecanismo adicional de proteção financeira."
          ]
        },
        {
          "heading": "8. Cancelamento, ausência e não comparecimento",
          "paragraphs": [
            "- Sem aceite por profissional, ou antes da contratação confirmada: cancelamento gratuito.",
            "- Até quatro minutos após a contratação confirmada, sem início de deslocamento: gratuito. Após quatro minutos, antes do deslocamento, somente poderá incidir taxa se houver mobilização efetivamente comprovada: Serviços, 30% da taxa de deslocamento; Entregas, 15% do preço do transporte; Fretes, 5% do preço do transporte. Sem mobilização comprovada, não haverá cobrança.",
            "- Após deslocamento efetivamente iniciado, antes da execução ou coleta: Serviços, 100% da taxa de deslocamento previamente discriminada; Entregas e Fretes, 15% do preço do transporte. A etapa efetiva da solicitação prevalece sobre o tempo transcorrido, quando a cobrança for legalmente cabível.",
            "- Se o Profissional não comparecer ou cancelar injustificadamente, se houver falha da Plataforma, cobrança indevida ou duplicada, ausência de aceite ou hipótese legal de cancelamento sem ônus, não se aplica taxa ao Cliente. Poderá solicitar novo atendimento ou restituição devida, integral quando cabível.",
            "- Na ausência do Cliente no local do atendimento ou coleta, após chegada registrada, tentativa de contato e tolerância de 15 minutos em Serviços e 10 minutos em Entregas ou Fretes, poderá ser cobrada a taxa de deslocamento integral nos Serviços ou 30% do preço do transporte em Entregas e Fretes; o restante será restituído quando cabível.",
            "- Cancelamento após coleta ou durante transporte: Entregas e Fretes, 50% do preço do transporte, sujeito à proporcionalidade e à solução segura da carga. Durante execução de Serviços: valor proporcional ao trabalho efetivamente prestado e despesas autorizadas. Cancelamentos por risco, item proibido, condição insegura ou assédio serão analisados conforme responsabilidade e legislação.",
            "As taxas por etapa não são cumulativas e não incidem sobre o valor da mercadoria. Poderão compensar mobilização, deslocamento e tempo comprovados, de forma proporcional e previamente informada. Nos pagamentos via Pix ou cartão, as tarifas efetivamente cobradas e não restituídas pelo processador poderão integrar o cálculo do reembolso somente quando legalmente permitido e previamente informado. Antes do cancelamento, o Cliente terá acesso às cobranças aplicáveis e ao saldo a restituir. Não haverá desconto quando a lei garantir restituição integral, inclusive direito de arrependimento quando aplicável. O estorno será solicitado ao processador, e o prazo de crédito dependerá do meio de pagamento e da instituição. As condições específicas constam da Política de Cancelamentos e Reembolsos.",
            "Se o Parceiro desistir antes ou durante o deslocamento, o ProntoAí poderá reencaminhar a solicitação com prioridade, sem nova cobrança ao Cliente por desistência injustificada. Durante execução ou após coleta, o suporte coordena as alternativas de continuidade, devolução ou transferência autorizada; se inviável, haverá restituição total ou parcial conforme execução e direitos legais."
          ]
        },
        {
          "heading": "9. Regras de serviços profissionais",
          "paragraphs": [
            "- O Cliente deve descrever corretamente o serviço, informar endereço completo, inclusive número, fornecer acesso seguro ao local, indicar se possui material ou precisa de orientação e informar riscos relevantes. A Plataforma poderá solicitar fotografias e demais informações necessárias ao orçamento.",
            "- O Profissional deve atuar com diligência, segurança, ferramentas adequadas e autorizações exigidas para a categoria.",
            "- Materiais fornecidos pelo Cliente são de sua responsabilidade quanto à qualidade e adequação, ressalvado o dever de orientação do Profissional. O Profissional responde pelos materiais que fornecer e pelos danos decorrentes de instalação inadequada; o comércio vendedor responde pelo produto vendido nos termos da lei. Materiais ou serviços adicionais exigem orçamento e aprovação prévia pela Comanda, inclusive pagamento pela Plataforma quando aplicável.",
            "- O Profissional responde pela execução, qualidade, danos causados por dolo ou culpa e obrigações fiscais e profissionais, sem prejuízo de responsabilidades legais de outros envolvidos.",
            "- O Cliente deve inspecionar o resultado quando possível, confirmar a conclusão somente após a execução e preservar evidências de eventual problema."
          ]
        },
        {
          "heading": "10. Entregas, fretes e mudanças",
          "paragraphs": [
            "O Cliente declara conteúdo, quantidade, peso, dimensões, valor e cuidados necessários, escolhe veículo compatível e fornece endereços completos e contatos corretos. Recomenda-se valor de mercadoria de até R$ 500,00 em Entregas e R$ 1.000,00 em Fretes, independentemente do veículo. São recomendações de segurança, não limites de contratação ou indenização. A ausência de limite geral não autoriza excesso de peso, dimensão incompatível, infração de trânsito ou transporte sem licença. O Transportador pode recusar carga inadequada, perigosa, divergente ou incompatível com o veículo.",
            "- São proibidos itens ilícitos, roubados, perigosos sem autorização, explosivos, armas ou munições sem autorização, drogas ilícitas, valores ou documentos cuja circulação seja proibida e qualquer item vedado por lei ou pelas regras exibidas na Plataforma.",
            "- O Cliente deve utilizar embalagem compatível e informar fragilidade, perecibilidade e necessidade de acondicionamento especial.",
            "- A Plataforma poderá exigir fotografias na coleta ou entrega, código de segurança ou outro meio de confirmação de recebimento, conforme a modalidade e o fluxo habilitado.",
            "- Avaria aparente ou item divergente deve ser comunicado no ato do recebimento, com ressalva e evidências. Problemas que não pudessem ser identificados imediatamente poderão ser comunicados posteriormente conforme direitos legais aplicáveis.",
            "- Extravio ou não entrega deve ser comunicado assim que constatado e, preferencialmente, em até 24 horas da previsão de entrega.",
            "- A conclusão financeira de Entregas e Fretes ocorre após confirmação de recebimento, salvo contestação, fraude ou impedimento legal; o saldo elegível integra o repasse semanal, conforme cláusula 6.",
            "A responsabilidade será apurada conforme a causa e as normas aplicáveis. O Cliente responde por informações inexatas, embalagem inadequada e endereço incorreto na medida de sua responsabilidade; o Transportador, pela guarda, transporte e entrega conforme as obrigações legais e contratuais; e o ProntoAí, pelas responsabilidades que a lei lhe atribuir. Roubo, acidente, força maior, avaria, extravio e fraude serão analisados individualmente. Não há seguro próprio de carga, acidente ou serviço disponibilizado pelo ProntoAí atualmente, sem afastar obrigações legais, inclusive seguros obrigatórios do transportador quando aplicáveis.",
            "Na ausência do destinatário após a coleta, registre a chegada, tente contato e aguarde 10 minutos. Caso não seja possível entregar, a mercadoria não perecível deverá retornar ao remetente ou ser armazenada temporariamente mediante autorização; perecíveis deverão ser devolvidos quando viável ou descartados mediante autorização e registro, respeitadas as normas aplicáveis. Entrega em portaria ou a terceiro exige autorização e comprovação. Retorno ou deslocamento adicional necessário poderá ser cobrado do contratante quando cabível, previamente informado e sem dupla cobrança. Após coleta, cancelamento não extingue os deveres de guarda e destinação segura."
          ]
        },
        {
          "heading": "11. Geolocalização, comunicação e evidências",
          "paragraphs": [
            "A geolocalização será utilizada para estimar distância e preço, identificar Parceiros disponíveis, distribuir solicitações próximas, confirmar chegada, acompanhar deslocamento, coleta, execução e entrega, prevenir fraude e resolver disputas. O acompanhamento vinculado à solicitação termina com sua conclusão ou cancelamento. Não há rastreamento ativo de profissional indisponível. Registros necessários poderão ser conservados conforme a Política de Privacidade.",
            "O destinatário poderá ser informado do status pelos canais operacionais disponibilizados, inclusive notificação no aplicativo quando cadastrado. Não há chat interno Cliente-Parceiro nem gravação de chamadas atualmente. O suporte recebe contestações e registros pertinentes por meio dos canais oficiais, e poderá enviar e-mails, notificações ou SMS conforme disponibilidade."
          ]
        },
        {
          "heading": "12. Avaliações e conteúdo do usuário",
          "paragraphs": [
            "Cliente e Parceiro poderão avaliar a experiência após conclusão. Avaliações de profissionais poderão ser exibidas publicamente na Plataforma; avaliações de Clientes terão finalidade interna e acesso conforme permissões. Devem retratar experiência real, sem discriminação, ameaça, fraude, informação pessoal desnecessária ou conteúdo ilícito. O usuário concede licença não exclusiva e gratuita para exibir e moderar conteúdo na Plataforma; uso institucional identificável depende de autorização específica, ressalvados dados anonimizados. Conteúdo inadequado poderá ser removido, com revisão pelo suporte. Fotografias de portfólio não devem conter dados de contato indevidos."
          ]
        },
        {
          "heading": "13. Condutas proibidas e prevenção a fraude",
          "paragraphs": [
            "- Usar conta falsa, documento adulterado, identidade alheia ou meio de pagamento não autorizado.",
            "- Manipular localização, avaliações, propostas, cancelamentos, evidências ou mecanismos de distribuição.",
            "- Solicitar ou transportar item proibido; praticar assédio, discriminação, violência, ameaça ou atividade ilícita.",
            "- Tentar acessar sistemas, dados ou contas sem autorização, introduzir código malicioso ou explorar vulnerabilidade.",
            "- Contornar cobranças da Plataforma ou deslocar artificialmente uma contratação iniciada nela para evitar comissão, durante a solicitação ativa ou conforme regra específica destacada.",
            "- Copiar, vender, extrair em massa ou utilizar dados da Plataforma para finalidade incompatível."
          ]
        },
        {
          "heading": "14. Suspensão, bloqueio e encerramento",
          "paragraphs": [
            "O ProntoAí poderá advertir, limitar, suspender ou encerrar contas em caso de risco à segurança, fraude, infração legal ou contratual, documento inválido, reclamações graves ou repetidas, ordem de autoridade ou necessidade de proteção da comunidade. Medidas urgentes poderão ser adotadas antes da manifestação; quando cabível, o usuário será informado dos fundamentos gerais e poderá pedir revisão.",
            "O usuário poderá solicitar o encerramento da conta e a exclusão de seus dados pelo aplicativo ou canal de privacidade. A solicitação de encerramento será processada em até 15 dias, preservadas obrigações pendentes, transações, registros legais e demais hipóteses de conservação autorizadas. Restrições de novas solicitações em dinheiro por comissão pendente seguem a cláusula 6, sem prejuízo do acesso às modalidades eletrônicas, ressalvadas outras medidas justificadas."
          ]
        },
        {
          "heading": "15. Disponibilidade, propriedade intelectual e terceiros",
          "paragraphs": [
            "O ProntoAí buscará disponibilidade e segurança razoáveis, mas poderá realizar manutenção e não garante operação ininterrupta ou ausência absoluta de falhas. Indisponibilidade não autoriza cobrança por serviço não prestado. Marcas, software, interfaces, bases, textos e demais ativos pertencem ao ProntoAí ou a licenciantes. É concedida licença pessoal, limitada, revogável e não transferível para uso regular da Plataforma.",
            "Serviços de mapas, pagamentos, hospedagem, comunicação e outros recursos necessários poderão ser fornecidos por terceiros sujeitos a condições próprias. O ProntoAí selecionará fornecedores e celebrará instrumentos compatíveis com a legislação, preservadas as responsabilidades legais de cada envolvido."
          ]
        },
        {
          "heading": "16. Responsabilidades e limites legais",
          "paragraphs": [
            "Cada usuário responde por seus atos, informações, propostas, execução, veículos, equipamentos, tributos e danos que causar. O ProntoAí poderá cooperar na apuração e oferecer mecanismos de suporte, sem assumir automaticamente a obrigação principal do Parceiro.",
            "O ProntoAí não responderá por dano decorrente de culpa exclusiva do usuário ou de terceiro, informação falsa, embalagem inadequada, item proibido, caso fortuito externo ou uso incompatível, quando comprovada a ruptura do nexo causal. Qualquer limitação será aplicada apenas na extensão permitida pela lei e não alcança dolo, culpa grave, violação de dados imputável, dever legal de indenizar ou direitos inderrogáveis do consumidor."
          ]
        },
        {
          "heading": "17. Atendimento, reclamações e cooperação",
          "paragraphs": [
            "Atendimento: aplicativo e suporte@prontoaiapp.com.br; site www.prontoaiapp.com.br. O usuário deve informar a identificação da solicitação e preservar evidências. O ProntoAí poderá compartilhar informações com autoridades, processadores e partes envolvidas quando necessário e permitido por lei. As demandas do consumidor serão respondidas em até 5 dias, observados prazos legais específicos."
          ]
        },
        {
          "heading": "18. Alterações destes Termos",
          "paragraphs": [
            "Alterações materiais serão comunicadas por notificação no aplicativo, e-mail ou outro canal adequado. Quando necessário, será solicitado novo aceite contratual. O texto vigente e a data de atualização ficarão disponíveis na Plataforma. Transações já formadas permanecem regidas pelas condições exibidas na contratação, salvo disposição legal ou alteração mais favorável."
          ]
        },
        {
          "heading": "19. Lei aplicável e solução de conflitos",
          "paragraphs": [
            "Aplicam-se as leis brasileiras. As partes buscarão solução pelos canais do ProntoAí e pelos meios públicos de defesa do consumidor. Fica assegurado ao consumidor ajuizar demanda em seu domicílio quando a lei assim permitir. Para relações sem natureza de consumo e quando válida a eleição, fica eleito o foro da Comarca de Peruíbe/SP, ressalvadas competências legais."
          ]
        },
        {
          "heading": "Referências legais e regulatórias",
          "paragraphs": [
            "- Lei nº 8.078/1990 - Código de Defesa do Consumidor.",
            "- Lei nº 10.406/2002 - Código Civil.",
            "- Lei nº 12.965/2014 - Marco Civil da Internet e Decreto nº 8.771/2016.",
            "- Lei nº 13.709/2018 - Lei Geral de Proteção de Dados Pessoais (LGPD).",
            "- Decreto nº 7.962/2013 - contratação no comércio eletrônico.",
            "- Resolução CD/ANPD nº 15/2024 - comunicação de incidentes de segurança.",
            "- Resolução CD/ANPD nº 18/2024 - atuação do encarregado pelo tratamento de dados pessoais.",
            "- Resolução CD/ANPD nº 19/2024 - transferência internacional de dados pessoais.",
            "- Guia Orientativo da ANPD sobre Legítimo Interesse (2024)."
          ]
        }
      ]
    }
  ],
  "politica-de-privacidade": [
    {
      "version": "2.1",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "O ProntoAí usa dados para cadastrar usuários, conectar Clientes e Parceiros, calcular deslocamentos, acompanhar serviços e entregas, processar pagamentos, verificar identidade, prevenir fraudes, atender solicitações e cumprir obrigações legais."
          ]
        },
        {
          "heading": "1. Quem é o controlador",
          "paragraphs": [
            "O controlador dos tratamentos descritos nesta Política é PRONTOAÍ SOLUÇÕES TECNOLÓGICAS LTDA., CNPJ 66.534.635/0001-87, com sede em Rua Maria Ferreira de Araújo, nº 150, Vila Romar, Peruíbe/SP, CEP 11771-328. Contato: suporte@prontoaiapp.com.br; site www.prontoaiapp.com.br.",
            "O canal oficial para solicitações de titulares e assuntos de proteção de dados é suporte@prontoaiapp.com.br, também acessível pelos canais de atendimento da Plataforma. As informações do encarregado serão disponibilizadas quando sua indicação for exigível."
          ]
        },
        {
          "heading": "2. A quem esta Política se aplica",
          "paragraphs": [
            "Aplica-se a Clientes, Profissionais, Transportadores, representantes e colaboradores de empresas usuárias do Operation OPs, responsáveis por comércios, destinatários de entregas, visitantes do site, candidatos a cadastro e pessoas que contatem o suporte. A Plataforma é destinada a maiores de 18 anos."
          ]
        },
        {
          "heading": "3. Dados que podemos tratar",
          "paragraphs": [
            "| Categoria | Exemplos |",
            "| --- | --- |",
            "| Cadastro e contato | Nome, CPF, data de nascimento, e-mail, telefone, endereço, fotografia, credenciais, dados de autenticação e perfil; login social e códigos de verificação quando utilizados. |",
            "| Verificação | Documentos de identidade, selfie, comprovante de residência, certificados, CNH, documento do veículo, CNPJ, documentos do representante e dados dos colaboradores, conforme perfil. |",
            "| Integridade e segurança | Resultados de validação automatizada, informações de antecedentes quando necessárias e legalmente permitidas, alertas antifraude e histórico de medidas na conta. |",
            "| Solicitações e contratos | Descrição, propostas, contrapropostas, preço, aceite, Comanda, cancelamento, reclamação, recurso, avaliações e histórico; fotografias de portfólio quando disponibilizadas. |",
            "| Localização e logística | Coordenadas, endereço de coleta e entrega, rota, distância, horário e chegada; localização do Parceiro disponível na medida necessária à distribuição de solicitações. |",
            "| Entrega e evidências | Conteúdo declarado, valor, peso, dimensões, fotos, código de segurança e outros comprovantes de recebimento quando exigidos. |",
            "| Pagamento | Valor, forma e status do pagamento, identificadores da transação, estornos, repasses, comissões, pagamentos em dinheiro e pendências; dados limitados fornecidos pelo Asaas. Dados completos de cartão e credenciais bancárias permanecem com o processador. |",
            "| Dispositivo e uso | IP, data e hora, sistema, modelo do aparelho, versão do app, logs, telas acessadas, falhas, cookies e identificadores. |",
            "| Comunicações | E-mails, solicitações de suporte, notificações e mensagens operacionais ou promocionais, conforme base legal; não gravamos chamadas. |",
            "| Fiscais | Enquadramento do Parceiro (pessoa física, MEI ou pessoa jurídica), CPF/CNPJ, dados para emissão de documento fiscal e informações sobre operações exigidas pelas administrações tributárias. |"
          ]
        },
        {
          "heading": "4. Como coletamos os dados",
          "paragraphs": [
            "- Diretamente do titular, durante cadastro, solicitação, proposta, execução, avaliação, suporte ou exercício de direitos.",
            "- De empresas usuárias do Operation OPs, quando cadastram representantes e colaboradores, sob dever de transparência e autorização adequada.",
            "- Automaticamente pelo aplicativo, site, dispositivo, cookies, logs, geolocalização e integrações, conforme permissões e configurações.",
            "- De Parceiros e destinatários, para comprovar coleta, entrega, conclusão, incidentes e contestações.",
            "- De fornecedores de pagamento, mapas, autenticação, comunicação, hospedagem e suporte tecnológico, nos limites das integrações efetivamente utilizadas.",
            "- De fontes públicas ou legítimas, quando necessário e legalmente permitido, para validação cadastral, avaliação de antecedentes pertinente à atividade, prevenção a fraude e cumprimento legal."
          ]
        },
        {
          "heading": "5. Finalidades e bases legais",
          "paragraphs": [
            "| Finalidade | Dados principais | Base legal típica |",
            "| --- | --- | --- |",
            "| Criar e administrar conta | Cadastro, contato, dispositivo | Procedimentos preliminares e execução de contrato; legítimo interesse para segurança. |",
            "| Intermediar solicitações | Perfil, descrição, localização, preço, aceite | Execução de contrato e procedimentos preliminares. |",
            "| Processar pagamentos e estornos | Identificadores, status financeiro, comissões, repasses e pendências | Execução de contrato; obrigação legal; legítimo interesse para prevenção de fraude quando aplicável. |",
            "| Verificar identidade e habilitação | Documentos, foto, CNH, veículo, CNPJ | Execução de contrato; legítimo interesse para segurança dos usuários e prevenção a fraude. |",
            "| Avaliar antecedentes e integridade | Registros pertinentes e decisão | Legítimo interesse, com teste de balanceamento e salvaguardas; exercício regular de direitos, quando aplicável. |",
            "| Calcular distância e acompanhar status | Localização, rota, horários | Execução de contrato; legítimo interesse quando adequado; consentimento quando exigível. Permissões do dispositivo são gerenciadas pelo usuário. |",
            "| Resolver reclamações | Evidências, fotos, localização, manifestações | Execução de contrato; exercício regular de direitos; obrigação legal. |",
            "| Segurança e prevenção a fraude | Logs, IP, dispositivo, comportamento | Legítimo interesse; exercício regular de direitos. |",
            "| Cumprir ordens e deveres | Dados solicitados pela autoridade | Cumprimento de obrigação legal ou regulatória; exercício regular de direitos. |",
            "| Cumprir obrigações fiscais | Enquadramento fiscal, valores e identificação das partes da operação | Cumprimento de obrigação legal ou regulatória (LGPD, art. 7º, II), inclusive deveres de informação de plataformas digitais. |",
            "| Aplicar multiplicador de demanda | Dados agregados de oferta e procura por categoria, região e horário | Legítimo interesse; não utiliza perfil ou histórico individual do Cliente. |",
            "| Melhorar o produto | Uso, falhas, dados agregados | Legítimo interesse com minimização; consentimento para tecnologias não essenciais, quando necessário. |",
            "| Marketing | Contato e preferências | Consentimento ou legítimo interesse, conforme o canal e a relação, sempre com opção de oposição/cancelamento. |",
            "O consentimento não será usado de forma genérica quando outra base legal for adequada. Ele poderá ser revogado a qualquer momento, sem afetar tratamentos anteriores válidos. A revogação pode limitar funcionalidades que dependam daquela permissão."
          ]
        },
        {
          "heading": "6. Geolocalização e rastreamento",
          "paragraphs": [
            "A localização permite identificar Parceiros disponíveis, calcular distância e preço, distribuir solicitações próximas, registrar chegada, acompanhar deslocamento, serviços, coleta e transporte, informar status, proteger usuários e analisar contestações. O acompanhamento vinculado à solicitação termina com sua conclusão ou cancelamento; não há rastreamento ativo de profissional indisponível. Registros necessários poderão ser conservados conforme a seção 10.",
            "O usuário pode alterar a permissão no aparelho. A desativação poderá impedir oferta ou acompanhamento de solicitações, cálculo de rota e comprovação de eventos."
          ]
        },
        {
          "heading": "7. Fotografias, documentos e validação cadastral",
          "paragraphs": [
            "Fotografias, selfies e documentos são utilizados na validação automatizada de cadastro e aprovação em até 24 horas, desde que completos e regulares; informações complementares poderão ser solicitadas. O acesso é restrito às pessoas e fornecedores autorizados, quando necessário. Não utilizamos reconhecimento facial biométrico atualmente. Se houver mudança relevante no tratamento, esta Política será atualizada previamente e serão adotadas as bases legais e salvaguardas exigidas.",
            "Certificados poderão ser exibidos como selo informativo. Antecedentes poderão ser consultados quando necessários, pertinentes e legalmente permitidos para a atividade, com acesso restrito, análise individual e possibilidade de revisão. O ProntoAí evitará coleta excessiva, tratamento discriminatório e divulgação pública desses registros.",
            "Avaliações dos profissionais poderão ser publicadas nos seus perfis na Plataforma; avaliações de Clientes têm finalidade interna e acesso restrito. Fotografias de portfólio poderão ser exibidas para apresentação dos serviços, conforme as regras de uso aplicáveis."
          ]
        },
        {
          "heading": "8. Compartilhamento de dados",
          "paragraphs": [
            "| Destinatário | Finalidade e dados compartilhados |",
            "| --- | --- |",
            "| Asaas | Processamento de pagamentos, retenções operacionais, repasses, estornos, antifraude e obrigações financeiras. |",
            "| Fornecedores de mapas e rotas | Mapas, geocodificação, rotas, distância e recursos de localização. |",
            "| Fornecedores de hospedagem e armazenamento | Hospedagem, armazenamento, banco de dados, logs, continuidade e segurança. |",
            "| Fornecedores de desenvolvimento e suporte técnico | Manutenção e suporte necessários, conforme a função e as obrigações de proteção de dados aplicáveis. |",
            "| Fornecedores de comunicação e verificação | Envio de notificações e códigos de verificação, quando utilizados. |",
            "| Fornecedores de autenticação | Autenticação por meios disponibilizados e escolhidos pelo usuário, quando utilizados. |",
            "| Clientes e Parceiros | Dados de perfil, localização e contato estritamente necessários à contratação, execução, segurança e entrega. |",
            "| Destinatários | Identificação mínima da entrega, status da entrega, contato operacional e confirmação de recebimento. |",
            "| Empresas usuárias do Operation OPs | Dados de colaboradores, Clientes e pedidos necessários ao atendimento, venda, entrega, distribuição de atividades e cobrança, conforme perfil de acesso. |",
            "| Autoridades e assessores | Cumprimento legal, defesa de direitos, investigação de fraude e resposta a ordens válidas. |",
            "| Administrações tributárias | Informações sobre operações realizadas por intermédio da Plataforma, na forma da legislação. |",
            "| Sucessores societários | Auditoria e reorganização, com confidencialidade e manutenção de direitos, quando aplicável. |",
            "O ProntoAí exigirá de operadores medidas de segurança e tratamento compatível com instruções e finalidades. Alguns parceiros poderão atuar como controladores independentes em atividades próprias, como prevenção a fraude, obrigações financeiras e mapas, conforme suas políticas."
          ]
        },
        {
          "heading": "9. Transferência internacional",
          "paragraphs": [
            "Quando houver transferência internacional de dados em razão de fornecedores ou integrações, ela observará mecanismos autorizados pela LGPD e pela regulamentação da ANPD, com salvaguardas adequadas e informação aos titulares conforme exigido. Informações sobre transferências efetivamente realizadas poderão ser solicitadas pelo canal de privacidade."
          ]
        },
        {
          "heading": "10. Por quanto tempo guardamos os dados",
          "paragraphs": [
            "Os dados serão mantidos pelo tempo necessário para as finalidades informadas, prestação do serviço, cumprimento de obrigações legais, prevenção de fraude, resolução de contestações e exercício regular de direitos. Após o encerramento da conta, dados desnecessários serão eliminados ou anonimizados, ressalvada conservação legalmente permitida. Não se aplica armazenamento indiscriminado.",
            "| Categoria | Critério de retenção |",
            "| --- | --- |",
            "| Conta e cadastro | Durante a conta ativa e após encerramento pelo prazo necessário a obrigações e defesa de direitos. |",
            "| Contratações e pagamentos | Pelo período exigido pelas obrigações fiscais e legais aplicáveis ou necessário ao exercício regular de direitos. |",
            "| Localização detalhada | Somente enquanto necessária à finalidade informada, segurança, contestação ou obrigação legal; depois, eliminação ou anonimização. |",
            "| Documentos de verificação | Durante a conta ativa; após encerramento, eliminação, salvo conservação necessária e legalmente permitida. |",
            "| Fotografias e comprovantes | Durante o prazo de reclamação e pelo período necessário a disputas e obrigações legais. |",
            "| Logs de aplicação | Registros de acesso à aplicação: seis meses quando aplicável o art. 15 do Marco Civil da Internet, ressalvadas hipóteses legais de conservação adicional. |",
            "| Incidentes de segurança | Ao menos 5 anos, nos termos da regulamentação da ANPD. |",
            "| Marketing | Até oposição, descadastramento, revogação ou fim da finalidade, preservando lista de bloqueio mínima. |"
          ]
        },
        {
          "heading": "11. Direitos do titular",
          "paragraphs": [
            "Nos termos da LGPD, o titular poderá solicitar, conforme aplicável:",
            "- confirmação da existência de tratamento e acesso aos dados;",
            "- correção de dados incompletos, inexatos ou desatualizados;",
            "- anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;",
            "- portabilidade, observadas regulamentação, segredos comercial e industrial;",
            "- informações sobre compartilhamentos e consequências de negar consentimento;",
            "- revogação do consentimento e eliminação de dados tratados com base nele, ressalvadas hipóteses legais de conservação;",
            "- oposição a tratamento irregular baseado em hipótese diversa do consentimento;",
            "- revisão de decisão tomada unicamente com base em tratamento automatizado que afete seus interesses, quando houver;",
            "- petição perante a ANPD e órgãos de defesa do consumidor.",
            "O pedido poderá ser enviado a suporte@prontoaiapp.com.br. O ProntoAí poderá confirmar a identidade do solicitante; confirmação de existência de tratamento e acesso serão fornecidos de imediato, em formato simplificado, ou em até 15 dias, por declaração completa (LGPD, art. 19). Os demais pedidos observarão os prazos legais aplicáveis. Limitações legítimas serão fundamentadas, respeitados os direitos de terceiros, segredo comercial e obrigações legais."
          ]
        },
        {
          "heading": "12. Segurança e incidentes",
          "paragraphs": [
            "O ProntoAí adota medidas técnicas e administrativas proporcionais aos riscos para proteger dados pessoais contra acesso não autorizado, perda, alteração, divulgação e tratamento indevido, sem divulgar detalhes de sua infraestrutura ou mecanismos internos de segurança. Nenhum sistema é absolutamente invulnerável.",
            "Incidentes que possam acarretar risco ou dano relevante serão comunicados à ANPD e aos titulares afetados no prazo e nas condições da regulamentação vigente, atualmente três dias úteis a partir do conhecimento pelo controlador, ressalvadas hipóteses específicas. Registros de incidentes serão mantidos por pelo menos cinco anos."
          ]
        },
        {
          "heading": "13. Cookies e tecnologias semelhantes",
          "paragraphs": [
            "O site e o aplicativo poderão usar tecnologias essenciais para autenticação, segurança, preferências e funcionamento e, quando efetivamente utilizadas, tecnologias de estatística e marketing com base legal adequada. No site, o visitante poderá aceitar, recusar ou configurar tecnologias opcionais e alterar preferências posteriormente. Cookies não essenciais sujeitos a consentimento permanecerão desativados até manifestação válida. A recusa não impedirá funções essenciais. Consulte a Política de Cookies.",
            "- Necessários: sessão, segurança, prevenção a fraude e funcionamento.",
            "- Preferências: idioma, região e escolhas do usuário.",
            "- Estatísticas: desempenho e uso agregado, conforme configuração.",
            "- Marketing: campanhas e atribuição, somente quando habilitados com base legal adequada."
          ]
        },
        {
          "heading": "14. Comunicações e notificações",
          "paragraphs": [
            "O ProntoAí poderá enviar confirmações, agendamentos, alertas de pagamento e segurança, atualizações contratuais, informações de status, suporte e mensagens necessárias à execução por notificações do aplicativo, e-mail ou SMS, conforme disponibilidade. Marketing depende de base legal adequada e oferece opção de descadastramento. O destinatário poderá receber mensagens operacionais mesmo sem conta, usando contato fornecido pelo Cliente, limitado à entrega; o Cliente deve informar dados corretos e possuir fundamento legítimo para fornecê-los."
          ]
        },
        {
          "heading": "15. Decisões, perfis e prevenção a fraude",
          "paragraphs": [
            "O ProntoAí poderá usar procedimentos automatizados para validação cadastral, distribuição de solicitações, prevenção de fraude, proteção de contas e restrição de novas solicitações em dinheiro por pendência financeira. O titular poderá solicitar informações e revisão de decisões exclusivamente automatizadas que afetem seus interesses nos casos previstos em lei, resguardados segredos comerciais e industriais. O multiplicador considera fatores agregados de oferta e procura, categoria, região e horário, sem uso de perfil individual do Cliente."
          ]
        },
        {
          "heading": "16. Dados de terceiros e empresas usuárias do Operation OPs",
          "paragraphs": [
            "Quem fornecer dados de destinatário, representante ou colaborador deve limitar-se ao necessário, informar a pessoa quando cabível e manter fundamento jurídico. Empresas usuárias do Operation OPs de entrega sob demanda, venda com entrega e gestão de equipes administram permissões e desligam acessos de colaboradores. Os dados do Cliente só poderão ser utilizados para executar pedidos, gerir atendimentos e cumprir obrigações legais. O ProntoAí poderá atuar como controlador ou operador conforme a finalidade, nos termos do contrato empresarial."
          ]
        },
        {
          "heading": "17. Exclusão de conta e conservação",
          "paragraphs": [
            "O usuário poderá solicitar exclusão da conta pelo aplicativo ou canal oficial. A solicitação de encerramento será processada em até 15 dias. Os documentos cadastrais são armazenados durante a vigência da conta; após o encerramento, os dados desnecessários serão eliminados ou anonimizados, ressalvados registros necessários a obrigações legais, transações pendentes, prevenção de fraude devidamente justificada e exercício regular de direitos. O titular será informado quando determinados registros precisarem ser conservados."
          ]
        },
        {
          "heading": "18. Atualizações desta Política",
          "paragraphs": [
            "Esta Política poderá ser atualizada para refletir mudanças legais, técnicas ou operacionais. Alterações materiais serão comunicadas por aplicativo, e-mail ou canal equivalente. Se uma nova finalidade depender de consentimento, será solicitada nova manifestação antes do tratamento. O texto vigente e a data de atualização permanecerão acessíveis."
          ]
        },
        {
          "heading": "19. Contato",
          "paragraphs": [
            "Canal oficial de privacidade: suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br. Correspondência: Rua Maria Ferreira de Araújo, nº 150, Vila Romar, Peruíbe/SP, CEP 11771-328. Ao contatar, informe o direito pretendido e dados suficientes para localizar a conta, evitando enviar documento completo sem solicitação."
          ]
        },
        {
          "heading": "Referências legais e regulatórias",
          "paragraphs": [
            "- Lei nº 8.078/1990 - Código de Defesa do Consumidor.",
            "- Lei nº 10.406/2002 - Código Civil.",
            "- Lei nº 12.965/2014 - Marco Civil da Internet e Decreto nº 8.771/2016.",
            "- Lei nº 13.709/2018 - Lei Geral de Proteção de Dados Pessoais (LGPD).",
            "- Decreto nº 7.962/2013 - contratação no comércio eletrônico.",
            "- Resolução CD/ANPD nº 15/2024 - comunicação de incidentes de segurança.",
            "- Resolução CD/ANPD nº 18/2024 - atuação do encarregado pelo tratamento de dados pessoais.",
            "- Resolução CD/ANPD nº 19/2024 - transferência internacional de dados pessoais.",
            "- Guia Orientativo da ANPD sobre Legítimo Interesse (2024)."
          ]
        }
      ]
    },
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "O ProntoAí usa dados para cadastrar usuários, conectar Clientes e Parceiros, calcular deslocamentos, acompanhar serviços e entregas, processar pagamentos, verificar identidade, prevenir fraudes, atender solicitações e cumprir obrigações legais."
          ]
        },
        {
          "heading": "1. Quem é o controlador",
          "paragraphs": [
            "O controlador dos tratamentos descritos nesta Política é PRONTOAÍ SOLUÇÕES TECNOLÓGICAS LTDA., CNPJ 66.534.635/0001-87, com sede em Rua Maria Ferreira de Araújo, nº 150, Vila Romar, Peruíbe/SP, CEP 11771-328. Contato: suporte@prontoaiapp.com.br; site www.prontoaiapp.com.br.",
            "O canal oficial para solicitações de titulares e assuntos de proteção de dados é suporte@prontoaiapp.com.br, também acessível pelos canais de atendimento da Plataforma. As informações do encarregado serão disponibilizadas quando sua indicação for exigível."
          ]
        },
        {
          "heading": "2. A quem esta Política se aplica",
          "paragraphs": [
            "Aplica-se a Clientes, Profissionais, Transportadores, representantes e colaboradores de empresas B2B, responsáveis por comércios, destinatários de entregas, visitantes do site, candidatos a cadastro e pessoas que contatem o suporte. A Plataforma é destinada a maiores de 18 anos."
          ]
        },
        {
          "heading": "3. Dados que podemos tratar",
          "paragraphs": [
            "| Categoria | Exemplos |",
            "| --- | --- |",
            "| Cadastro e contato | Nome, CPF, data de nascimento, e-mail, telefone, endereço, fotografia, credenciais, dados de autenticação e perfil; login social e códigos de verificação quando utilizados. |",
            "| Verificação | Documentos de identidade, selfie, comprovante de residência, certificados, CNH, documento do veículo, CNPJ, documentos do representante e dados dos colaboradores, conforme perfil. |",
            "| Integridade e segurança | Resultados de validação automatizada, informações de antecedentes quando necessárias e legalmente permitidas, alertas antifraude e histórico de medidas na conta. |",
            "| Solicitações e contratos | Descrição, propostas, contrapropostas, preço, aceite, Comanda, cancelamento, reclamação, recurso, avaliações e histórico; fotografias de portfólio quando disponibilizadas. |",
            "| Localização e logística | Coordenadas, endereço de coleta e entrega, rota, distância, horário e chegada; localização do Parceiro disponível na medida necessária à distribuição de solicitações. |",
            "| Entrega e evidências | Conteúdo declarado, valor, peso, dimensões, fotos, código de segurança e outros comprovantes de recebimento quando exigidos. |",
            "| Pagamento | Valor, forma e status do pagamento, identificadores da transação, estornos, repasses, comissões, pagamentos em dinheiro e pendências; dados limitados fornecidos pelo Asaas. Dados completos de cartão e credenciais bancárias permanecem com o processador. |",
            "| Dispositivo e uso | IP, data e hora, sistema, modelo do aparelho, versão do app, logs, telas acessadas, falhas, cookies e identificadores. |",
            "| Comunicações | E-mails, solicitações de suporte, notificações e mensagens operacionais ou promocionais, conforme base legal; não gravamos chamadas. |",
            "| Fiscais | Enquadramento do Parceiro (pessoa física, MEI ou pessoa jurídica), CPF/CNPJ, dados para emissão de documento fiscal e informações sobre operações exigidas pelas administrações tributárias. |"
          ]
        },
        {
          "heading": "4. Como coletamos os dados",
          "paragraphs": [
            "- Diretamente do titular, durante cadastro, solicitação, proposta, execução, avaliação, suporte ou exercício de direitos.",
            "- De empresas B2B, quando cadastram representantes e colaboradores, sob dever de transparência e autorização adequada.",
            "- Automaticamente pelo aplicativo, site, dispositivo, cookies, logs, geolocalização e integrações, conforme permissões e configurações.",
            "- De Parceiros e destinatários, para comprovar coleta, entrega, conclusão, incidentes e contestações.",
            "- De fornecedores de pagamento, mapas, autenticação, comunicação, hospedagem e suporte tecnológico, nos limites das integrações efetivamente utilizadas.",
            "- De fontes públicas ou legítimas, quando necessário e legalmente permitido, para validação cadastral, avaliação de antecedentes pertinente à atividade, prevenção a fraude e cumprimento legal."
          ]
        },
        {
          "heading": "5. Finalidades e bases legais",
          "paragraphs": [
            "| Finalidade | Dados principais | Base legal típica |",
            "| --- | --- | --- |",
            "| Criar e administrar conta | Cadastro, contato, dispositivo | Procedimentos preliminares e execução de contrato; legítimo interesse para segurança. |",
            "| Intermediar solicitações | Perfil, descrição, localização, preço, aceite | Execução de contrato e procedimentos preliminares. |",
            "| Processar pagamentos e estornos | Identificadores, status financeiro, comissões, repasses e pendências | Execução de contrato; obrigação legal; legítimo interesse para prevenção de fraude quando aplicável. |",
            "| Verificar identidade e habilitação | Documentos, foto, CNH, veículo, CNPJ | Execução de contrato; legítimo interesse para segurança dos usuários e prevenção a fraude. |",
            "| Avaliar antecedentes e integridade | Registros pertinentes e decisão | Legítimo interesse, com teste de balanceamento e salvaguardas; exercício regular de direitos, quando aplicável. |",
            "| Calcular distância e acompanhar status | Localização, rota, horários | Execução de contrato; legítimo interesse quando adequado; consentimento quando exigível. Permissões do dispositivo são gerenciadas pelo usuário. |",
            "| Resolver reclamações | Evidências, fotos, localização, manifestações | Execução de contrato; exercício regular de direitos; obrigação legal. |",
            "| Segurança e prevenção a fraude | Logs, IP, dispositivo, comportamento | Legítimo interesse; exercício regular de direitos. |",
            "| Cumprir ordens e deveres | Dados solicitados pela autoridade | Cumprimento de obrigação legal ou regulatória; exercício regular de direitos. |",
            "| Cumprir obrigações fiscais | Enquadramento fiscal, valores e identificação das partes da operação | Cumprimento de obrigação legal ou regulatória (LGPD, art. 7º, II), inclusive deveres de informação de plataformas digitais. |",
            "| Aplicar multiplicador de demanda | Dados agregados de oferta e procura por categoria, região e horário | Legítimo interesse; não utiliza perfil ou histórico individual do Cliente. |",
            "| Melhorar o produto | Uso, falhas, dados agregados | Legítimo interesse com minimização; consentimento para tecnologias não essenciais, quando necessário. |",
            "| Marketing | Contato e preferências | Consentimento ou legítimo interesse, conforme o canal e a relação, sempre com opção de oposição/cancelamento. |",
            "O consentimento não será usado de forma genérica quando outra base legal for adequada. Ele poderá ser revogado a qualquer momento, sem afetar tratamentos anteriores válidos. A revogação pode limitar funcionalidades que dependam daquela permissão."
          ]
        },
        {
          "heading": "6. Geolocalização e rastreamento",
          "paragraphs": [
            "A localização permite identificar Parceiros disponíveis, calcular distância e preço, distribuir solicitações próximas, registrar chegada, acompanhar deslocamento, serviços, coleta e transporte, informar status, proteger usuários e analisar contestações. O acompanhamento vinculado à solicitação termina com sua conclusão ou cancelamento; não há rastreamento ativo de profissional indisponível. Registros necessários poderão ser conservados conforme a seção 10.",
            "O usuário pode alterar a permissão no aparelho. A desativação poderá impedir oferta ou acompanhamento de solicitações, cálculo de rota e comprovação de eventos."
          ]
        },
        {
          "heading": "7. Fotografias, documentos e validação cadastral",
          "paragraphs": [
            "Fotografias, selfies e documentos são utilizados na validação automatizada de cadastro e aprovação em até 24 horas, desde que completos e regulares; informações complementares poderão ser solicitadas. O acesso é restrito às pessoas e fornecedores autorizados, quando necessário. Não utilizamos reconhecimento facial biométrico atualmente. Se houver mudança relevante no tratamento, esta Política será atualizada previamente e serão adotadas as bases legais e salvaguardas exigidas.",
            "Certificados poderão ser exibidos como selo informativo. Antecedentes poderão ser consultados quando necessários, pertinentes e legalmente permitidos para a atividade, com acesso restrito, análise individual e possibilidade de revisão. O ProntoAí evitará coleta excessiva, tratamento discriminatório e divulgação pública desses registros.",
            "Avaliações dos profissionais poderão ser publicadas nos seus perfis na Plataforma; avaliações de Clientes têm finalidade interna e acesso restrito. Fotografias de portfólio poderão ser exibidas para apresentação dos serviços, conforme as regras de uso aplicáveis."
          ]
        },
        {
          "heading": "8. Compartilhamento de dados",
          "paragraphs": [
            "| Destinatário | Finalidade e dados compartilhados |",
            "| --- | --- |",
            "| Asaas | Processamento de pagamentos, retenções operacionais, repasses, estornos, antifraude e obrigações financeiras. |",
            "| Fornecedores de mapas e rotas | Mapas, geocodificação, rotas, distância e recursos de localização. |",
            "| Fornecedores de hospedagem e armazenamento | Hospedagem, armazenamento, banco de dados, logs, continuidade e segurança. |",
            "| Fornecedores de desenvolvimento e suporte técnico | Manutenção e suporte necessários, conforme a função e as obrigações de proteção de dados aplicáveis. |",
            "| Fornecedores de comunicação e verificação | Envio de notificações e códigos de verificação, quando utilizados. |",
            "| Fornecedores de autenticação | Autenticação por meios disponibilizados e escolhidos pelo usuário, quando utilizados. |",
            "| Clientes e Parceiros | Dados de perfil, localização e contato estritamente necessários à contratação, execução, segurança e entrega. |",
            "| Destinatários | Identificação mínima da entrega, status da entrega, contato operacional e confirmação de recebimento. |",
            "| Empresas B2B | Dados de colaboradores, Clientes e pedidos necessários ao atendimento, venda, entrega, distribuição de atividades e cobrança, conforme perfil de acesso. |",
            "| Autoridades e assessores | Cumprimento legal, defesa de direitos, investigação de fraude e resposta a ordens válidas. |",
            "| Administrações tributárias | Informações sobre operações realizadas por intermédio da Plataforma, na forma da legislação. |",
            "| Sucessores societários | Auditoria e reorganização, com confidencialidade e manutenção de direitos, quando aplicável. |",
            "O ProntoAí exigirá de operadores medidas de segurança e tratamento compatível com instruções e finalidades. Alguns parceiros poderão atuar como controladores independentes em atividades próprias, como prevenção a fraude, obrigações financeiras e mapas, conforme suas políticas."
          ]
        },
        {
          "heading": "9. Transferência internacional",
          "paragraphs": [
            "Quando houver transferência internacional de dados em razão de fornecedores ou integrações, ela observará mecanismos autorizados pela LGPD e pela regulamentação da ANPD, com salvaguardas adequadas e informação aos titulares conforme exigido. Informações sobre transferências efetivamente realizadas poderão ser solicitadas pelo canal de privacidade."
          ]
        },
        {
          "heading": "10. Por quanto tempo guardamos os dados",
          "paragraphs": [
            "Os dados serão mantidos pelo tempo necessário para as finalidades informadas, prestação do serviço, cumprimento de obrigações legais, prevenção de fraude, resolução de contestações e exercício regular de direitos. Após o encerramento da conta, dados desnecessários serão eliminados ou anonimizados, ressalvada conservação legalmente permitida. Não se aplica armazenamento indiscriminado.",
            "| Categoria | Critério de retenção |",
            "| --- | --- |",
            "| Conta e cadastro | Durante a conta ativa e após encerramento pelo prazo necessário a obrigações e defesa de direitos. |",
            "| Contratações e pagamentos | Pelo período exigido pelas obrigações fiscais e legais aplicáveis ou necessário ao exercício regular de direitos. |",
            "| Localização detalhada | Somente enquanto necessária à finalidade informada, segurança, contestação ou obrigação legal; depois, eliminação ou anonimização. |",
            "| Documentos de verificação | Durante a conta ativa; após encerramento, eliminação, salvo conservação necessária e legalmente permitida. |",
            "| Fotografias e comprovantes | Durante o prazo de reclamação e pelo período necessário a disputas e obrigações legais. |",
            "| Logs de aplicação | Registros de acesso à aplicação: seis meses quando aplicável o art. 15 do Marco Civil da Internet, ressalvadas hipóteses legais de conservação adicional. |",
            "| Incidentes de segurança | Ao menos 5 anos, nos termos da regulamentação da ANPD. |",
            "| Marketing | Até oposição, descadastramento, revogação ou fim da finalidade, preservando lista de bloqueio mínima. |"
          ]
        },
        {
          "heading": "11. Direitos do titular",
          "paragraphs": [
            "Nos termos da LGPD, o titular poderá solicitar, conforme aplicável:",
            "- confirmação da existência de tratamento e acesso aos dados;",
            "- correção de dados incompletos, inexatos ou desatualizados;",
            "- anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;",
            "- portabilidade, observadas regulamentação, segredos comercial e industrial;",
            "- informações sobre compartilhamentos e consequências de negar consentimento;",
            "- revogação do consentimento e eliminação de dados tratados com base nele, ressalvadas hipóteses legais de conservação;",
            "- oposição a tratamento irregular baseado em hipótese diversa do consentimento;",
            "- revisão de decisão tomada unicamente com base em tratamento automatizado que afete seus interesses, quando houver;",
            "- petição perante a ANPD e órgãos de defesa do consumidor.",
            "O pedido poderá ser enviado a suporte@prontoaiapp.com.br. O ProntoAí poderá confirmar a identidade do solicitante; confirmação de existência de tratamento e acesso serão fornecidos de imediato, em formato simplificado, ou em até 15 dias, por declaração completa (LGPD, art. 19). Os demais pedidos observarão os prazos legais aplicáveis. Limitações legítimas serão fundamentadas, respeitados os direitos de terceiros, segredo comercial e obrigações legais."
          ]
        },
        {
          "heading": "12. Segurança e incidentes",
          "paragraphs": [
            "O ProntoAí adota medidas técnicas e administrativas proporcionais aos riscos para proteger dados pessoais contra acesso não autorizado, perda, alteração, divulgação e tratamento indevido, sem divulgar detalhes de sua infraestrutura ou mecanismos internos de segurança. Nenhum sistema é absolutamente invulnerável.",
            "Incidentes que possam acarretar risco ou dano relevante serão comunicados à ANPD e aos titulares afetados no prazo e nas condições da regulamentação vigente, atualmente três dias úteis a partir do conhecimento pelo controlador, ressalvadas hipóteses específicas. Registros de incidentes serão mantidos por pelo menos cinco anos."
          ]
        },
        {
          "heading": "13. Cookies e tecnologias semelhantes",
          "paragraphs": [
            "O site e o aplicativo poderão usar tecnologias essenciais para autenticação, segurança, preferências e funcionamento e, quando efetivamente utilizadas, tecnologias de estatística e marketing com base legal adequada. No site, o visitante poderá aceitar, recusar ou configurar tecnologias opcionais e alterar preferências posteriormente. Cookies não essenciais sujeitos a consentimento permanecerão desativados até manifestação válida. A recusa não impedirá funções essenciais. Consulte a Política de Cookies.",
            "- Necessários: sessão, segurança, prevenção a fraude e funcionamento.",
            "- Preferências: idioma, região e escolhas do usuário.",
            "- Estatísticas: desempenho e uso agregado, conforme configuração.",
            "- Marketing: campanhas e atribuição, somente quando habilitados com base legal adequada."
          ]
        },
        {
          "heading": "14. Comunicações e notificações",
          "paragraphs": [
            "O ProntoAí poderá enviar confirmações, agendamentos, alertas de pagamento e segurança, atualizações contratuais, informações de status, suporte e mensagens necessárias à execução por notificações do aplicativo, e-mail ou SMS, conforme disponibilidade. Marketing depende de base legal adequada e oferece opção de descadastramento. O destinatário poderá receber mensagens operacionais mesmo sem conta, usando contato fornecido pelo Cliente, limitado à entrega; o Cliente deve informar dados corretos e possuir fundamento legítimo para fornecê-los."
          ]
        },
        {
          "heading": "15. Decisões, perfis e prevenção a fraude",
          "paragraphs": [
            "O ProntoAí poderá usar procedimentos automatizados para validação cadastral, distribuição de solicitações, prevenção de fraude, proteção de contas e restrição de novas solicitações em dinheiro por pendência financeira. O titular poderá solicitar informações e revisão de decisões exclusivamente automatizadas que afetem seus interesses nos casos previstos em lei, resguardados segredos comerciais e industriais. O multiplicador considera fatores agregados de oferta e procura, categoria, região e horário, sem uso de perfil individual do Cliente."
          ]
        },
        {
          "heading": "16. Dados de terceiros e empresas B2B",
          "paragraphs": [
            "Quem fornecer dados de destinatário, representante ou colaborador deve limitar-se ao necessário, informar a pessoa quando cabível e manter fundamento jurídico. Empresas B2B de entrega sob demanda, venda com entrega e gestão de equipes administram permissões e desligam acessos de colaboradores. Os dados do Cliente só poderão ser utilizados para executar pedidos, gerir atendimentos e cumprir obrigações legais. O ProntoAí poderá atuar como controlador ou operador conforme a finalidade, nos termos do contrato empresarial."
          ]
        },
        {
          "heading": "17. Exclusão de conta e conservação",
          "paragraphs": [
            "O usuário poderá solicitar exclusão da conta pelo aplicativo ou canal oficial. A solicitação de encerramento será processada em até 15 dias. Os documentos cadastrais são armazenados durante a vigência da conta; após o encerramento, os dados desnecessários serão eliminados ou anonimizados, ressalvados registros necessários a obrigações legais, transações pendentes, prevenção de fraude devidamente justificada e exercício regular de direitos. O titular será informado quando determinados registros precisarem ser conservados."
          ]
        },
        {
          "heading": "18. Atualizações desta Política",
          "paragraphs": [
            "Esta Política poderá ser atualizada para refletir mudanças legais, técnicas ou operacionais. Alterações materiais serão comunicadas por aplicativo, e-mail ou canal equivalente. Se uma nova finalidade depender de consentimento, será solicitada nova manifestação antes do tratamento. O texto vigente e a data de atualização permanecerão acessíveis."
          ]
        },
        {
          "heading": "19. Contato",
          "paragraphs": [
            "Canal oficial de privacidade: suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br. Correspondência: Rua Maria Ferreira de Araújo, nº 150, Vila Romar, Peruíbe/SP, CEP 11771-328. Ao contatar, informe o direito pretendido e dados suficientes para localizar a conta, evitando enviar documento completo sem solicitação."
          ]
        },
        {
          "heading": "Referências legais e regulatórias",
          "paragraphs": [
            "- Lei nº 8.078/1990 - Código de Defesa do Consumidor.",
            "- Lei nº 10.406/2002 - Código Civil.",
            "- Lei nº 12.965/2014 - Marco Civil da Internet e Decreto nº 8.771/2016.",
            "- Lei nº 13.709/2018 - Lei Geral de Proteção de Dados Pessoais (LGPD).",
            "- Decreto nº 7.962/2013 - contratação no comércio eletrônico.",
            "- Resolução CD/ANPD nº 15/2024 - comunicação de incidentes de segurança.",
            "- Resolução CD/ANPD nº 18/2024 - atuação do encarregado pelo tratamento de dados pessoais.",
            "- Resolução CD/ANPD nº 19/2024 - transferência internacional de dados pessoais.",
            "- Guia Orientativo da ANPD sobre Legítimo Interesse (2024)."
          ]
        }
      ]
    }
  ],
  "politica-de-cookies": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Abrangência",
          "paragraphs": [
            "Esta política complementa a Política de Privacidade e se aplica ao site e ambientes web do ProntoAí. Cookies e tecnologias semelhantes podem guardar preferências, manter sessões e apoiar funcionalidades, segurança e melhoria dos serviços."
          ]
        },
        {
          "heading": "Categorias",
          "paragraphs": [
            "- Necessários: recursos indispensáveis à sessão, autenticação, funcionamento e segurança.",
            "- Preferências: idioma, região e escolhas, quando utilizados.",
            "- Estatísticas: análise de uso e desempenho, quando habilitada.",
            "- Marketing: campanhas e atribuição, quando habilitados com base legal adequada.",
            "Recursos não essenciais sujeitos a consentimento permanecerão desativados antes da manifestação válida. A finalidade, duração e terceiros dos recursos efetivamente usados serão informados no painel de preferências ou na relação de cookies disponibilizada no site."
          ]
        },
        {
          "heading": "Escolhas do visitante",
          "paragraphs": [
            "O visitante poderá aceitar, recusar os opcionais ou configurar suas preferências e alterá-las posteriormente. A rejeição de cookies opcionais não impedirá o funcionamento essencial. Cookies indispensáveis podem ser gerenciados pelo navegador, mas a desativação pode limitar funcionalidades necessárias. A revogação não afeta tratamentos anteriores válidos."
          ]
        },
        {
          "heading": "Direitos",
          "paragraphs": [
            "O tratamento de dados relacionados a cookies está sujeito à Política de Privacidade. Dúvidas e exercício de direitos: suporte@prontoaiapp.com.br."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "codigo-de-conduta-e-seguranca": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Respeito e segurança",
          "paragraphs": [
            "Clientes, profissionais, entregadores, freteiros, empresas e colaboradores devem agir com respeito, sem discriminação, assédio, ameaça, violência ou exploração. Não se deve solicitar ou executar atividade ilícita. Em condição insegura, interrompa a atividade quando possível e comunique o suporte; em emergência, use os serviços públicos competentes."
          ]
        },
        {
          "heading": "Integridade e avaliações",
          "paragraphs": [
            "É proibido falsificar cadastro, compartilhar, vender ou alugar conta, simular solicitações, manipular localização, propostas, avaliações, cancelamentos ou comprovantes, confirmar entrega fictícia, usar códigos indevidamente, cobrar valores não aprovados ou contornar cobranças legítimas da Plataforma. As avaliações devem refletir experiência real, sem divulgação de dados pessoais desnecessários, ofensas ou fraude. Avaliações de profissionais poderão ser públicas; avaliações dos Clientes terão finalidade interna. Portfólio não deve conter dados de contato indevidos."
          ]
        },
        {
          "heading": "Privacidade e medidas",
          "paragraphs": [
            "Use os dados de outros usuários exclusivamente para a finalidade autorizada; não pratique assédio posterior ao atendimento ou exposição pública indevida. Denúncias podem ser encaminhadas pelo aplicativo ou suporte. Medidas proporcionais, inclusive restrições ou suspensão, poderão ser adotadas diante de fraude, risco, infração ou conduta proibida, com comunicação e possibilidade de revisão quando cabível. Medidas urgentes de proteção podem anteceder manifestação. A mera recusa de oportunidade pelo profissional independente não constitui infração. Restrições financeiras seguem a política de pagamentos, não critérios de punição por recusa."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "politica-de-seguranca-e-prevencao-a-fraudes": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Cadastro e proteção",
          "paragraphs": [
            "A validação e aprovação cadastral automatizadas ocorrem em até 24 horas quando informações e documentos estão completos e regulares. Não constituem certificado de idoneidade ou garantia de qualidade. A Plataforma utiliza registros pertinentes e canais de atendimento para prevenção de fraudes e proteção dos usuários, sem expor detalhes internos de tecnologia. Proteja credenciais e códigos, confira dados da contratação e não compartilhe senhas."
          ]
        },
        {
          "heading": "Durante a contratação",
          "paragraphs": [
            "Confirme endereço, profissional, conteúdo e condições combinadas. Não registre coleta, recebimento ou conclusão antes da ocorrência real. Em caso de suspeita de fraude, cobrança indevida, extravio, avaria, não entrega ou risco, comunique o suporte com identificação da solicitação, fotos e registros disponíveis, sem envio desnecessário de dados pessoais. O ProntoAí poderá pedir esclarecimentos, preservar evidências legalmente permitidas, ouvir envolvidos, cooperar com autoridades e aplicar medidas proporcionais."
          ]
        },
        {
          "heading": "Apuração e responsabilidades",
          "paragraphs": [
            "Valores controvertidos poderão ficar sujeitos à análise conforme as condições financeiras aplicáveis. O suporte pode facilitar reexecução, restituição ou outra solução devida, conforme a natureza da ocorrência e a legislação. Não há compensação automática por tabela ou seguro próprio oferecido pelo ProntoAí; os direitos legais de reparação e seguros obrigatórios aplicáveis permanecem preservados. Decisões relevantes podem ser contestadas pelo suporte; direitos de titulares de dados constam da Política de Privacidade."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "politica-de-pagamentos-e-repasses": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Preços e processamento",
          "paragraphs": [
            "Antes da confirmação, o Cliente recebe o preço final e as condições aplicáveis, incluindo deslocamento discriminado nos Serviços, taxas, adicionais autorizados e multiplicador de demanda quando houver. Comissões, tarifas e descontos dos Parceiros são informados previamente e registrados no extrato. Pix e cartão são processados pelo Asaas; o ProntoAí organiza os repasses conforme arranjo contratado e não oferece carteira digital ou serviço bancário."
          ]
        },
        {
          "heading": "Liberação e repasse semanal",
          "paragraphs": [
            "Nos Serviços pagos eletronicamente, a retenção dura 48 horas completas a partir do registro da conclusão, mesmo diante de confirmação ou avaliação positiva. Sem contestação, o valor passa a integrar o saldo elegível. Valores controvertidos permanecem sujeitos à análise. Em Entregas e Fretes, a elegibilidade ocorre após conclusão e recebimento validados, salvo contestação, fraude ou impedimento legítimo. O repasse de todos os módulos ocorre semanalmente, conforme calendário disponibilizado no aplicativo, descontos cabíveis e prazos do processador. Tornar-se elegível não equivale a transferência imediata. Antecipações e repasses adicionais poderão ser solicitados quando habilitados, mediante tarifa previamente informada. Alterações de calendário e condições serão comunicadas antes da vigência."
          ]
        },
        {
          "heading": "Pagamento em dinheiro",
          "paragraphs": [
            "Quando habilitado, o Cliente paga diretamente ao profissional. Após conclusão, o aplicativo disponibiliza QR Code Pix para quitar a comissão em até 24 horas. Se a pendência não for quitada no prazo, novas solicitações em dinheiro ficam indisponíveis; as de Pix e cartão permanecem disponíveis, ressalvadas outras restrições legítimas. O profissional autoriza desconto da pendência comprovada de créditos elegíveis antes do repasse semanal, limitado ao valor devido e registrado no extrato. A regularização restabelece a modalidade em dinheiro, observadas as demais condições aplicáveis. Não há retenção ou estorno direto do dinheiro recebido pelo profissional."
          ]
        },
        {
          "heading": "Empresas e restituições",
          "paragraphs": [
            "Gestão de equipes tem mensalidade conforme o plano contratado e não tem comissão adicional pelos serviços da equipe. Entrega sob demanda e venda com entrega não têm mensalidade específica da modalidade e podem incluir taxa de transação e comissão pelo transporte intermediado; não há comissão sobre o produto ou sobre transporte feito por entregador próprio. Estornos, ajustes, contestações e chargebacks seguem a legislação, condições pactuadas e procedimento de apuração. Tarifas financeiras efetivamente cobradas e não restituídas só poderão reduzir reembolso quando legalmente permitido e informado previamente, nunca nas hipóteses de restituição integral obrigatória. Não será imposto crédito interno em substituição à restituição legalmente devida."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "cancelamentos-e-reembolsos": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Critérios aplicáveis",
          "paragraphs": [
            "A cobrança depende da causa, etapa e mobilização efetiva, do deslocamento comprovado e da informação prévia. Os percentuais são calculados sobre a taxa de deslocamento discriminada nos Serviços ou o preço contratado do transporte em Entregas e Fretes, nunca sobre o valor da mercadoria. As cobranças por etapa não são cumulativas; prevalece a etapa efetivamente atingida quando legalmente cabível. Até quatro minutos após contratação confirmada, sem deslocamento, é gratuito. Após quatro minutos sem mobilização comprovada, continua gratuito.",
            "| Situação | Serviços | Entregas | Fretes |",
            "| --- | --- | --- | --- |",
            "| Sem aceite ou contratação confirmada | Gratuito | Gratuito | Gratuito |",
            "| Até 4 minutos sem deslocamento | Gratuito | Gratuito | Gratuito |",
            "| Após 4 minutos sem mobilização | Gratuito | Gratuito | Gratuito |",
            "| Após 4 minutos com mobilização comprovada, sem deslocamento | 30% do deslocamento | 15% do transporte | 5% do transporte |",
            "| Deslocamento efetivo, antes da execução ou coleta | 100% do deslocamento | 15% do transporte | 15% do transporte |",
            "| Cliente ausente no atendimento ou coleta após tolerância | 100% do deslocamento | 30% do transporte | 30% do transporte |",
            "| Após coleta ou durante transporte | Não aplicável | 50% do transporte | 50% do transporte |",
            "| Durante execução de serviço | Proporcional à execução e despesas autorizadas | Não aplicável | Não aplicável |",
            "| Tolerância por ausência no atendimento ou coleta | 15 minutos | 10 minutos | 10 minutos |"
          ]
        },
        {
          "heading": "Ausência e destinação",
          "paragraphs": [
            "A tolerância começa após chegada registrada ao endereço correto e tentativa de contato. Se o destinatário estiver ausente após coleta, aguarde 10 minutos e siga o procedimento de devolução ou destinação autorizada, conforme as condições de Entregas e Fretes. O cancelamento não extingue a guarda. O retorno adicional comprovadamente necessário poderá ser cobrado quando cabível, informado e sem duplicidade. A cobrança após coleta está sujeita à proporcionalidade do trabalho realizado e aos direitos legais."
          ]
        },
        {
          "heading": "Sem cobrança",
          "paragraphs": [
            "Não há taxa se nenhum profissional aceitou, se houve não comparecimento ou cancelamento injustificado do profissional, falha operacional do ProntoAí, cobrança duplicada ou indevida, ou hipótese legal de cancelamento sem ônus. Na desistência do profissional, poderá haver reencaminhamento prioritário, sem nova cobrança decorrente da desistência injustificada; durante execução ou após coleta, o suporte coordena continuidade, devolução ou transferência autorizada. Quando não houver continuidade, aplica-se restituição total ou parcial conforme a execução e os direitos legais."
          ]
        },
        {
          "heading": "Reembolso e contestação",
          "paragraphs": [
            "O Cliente terá acesso ao cálculo e ao saldo a restituir antes da confirmação do cancelamento. Nos pagamentos via Pix ou cartão, a tarifa efetivamente cobrada e não restituída pelo processador financeiro poderá compor o cálculo apenas quando legalmente permitido, previamente informado e sem duplicidade. Não haverá desconto quando a legislação assegurar restituição integral, incluindo direito de arrependimento quando aplicável. A taxa de cancelamento não é multa punitiva e deve guardar proporcionalidade com a mobilização e execução. O estorno será solicitado ao processador sem demora indevida; o crédito observa o meio de pagamento e os prazos legais. No dinheiro, o profissional recebeu diretamente, e o ProntoAí poderá mediar a restituição devida; não há mecanismo direto de estorno do valor recebido por ele. O suporte recebe evidências e pedidos de revisão. Em falha de serviço, observe a Política de Garantia Operacional."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "direitos-de-privacidade": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Como exercer seus direitos",
          "paragraphs": [
            "Use o aplicativo ou envie solicitação para suporte@prontoaiapp.com.br, indicando o direito pretendido e dados suficientes para identificar a conta, sem enviar documentos completos desnecessariamente. A identidade do solicitante poderá ser confirmada para proteger os dados.",
            "Conforme aplicável, é possível solicitar confirmação e acesso, correção, informação sobre compartilhamento e consequências de não consentir, anonimização, bloqueio ou eliminação de dados desnecessários ou irregulares, portabilidade nos termos da regulamentação, revogação de consentimento, oposição a tratamento irregular, revisão de decisões exclusivamente automatizadas que afetem interesses e petição perante a ANPD."
          ]
        },
        {
          "heading": "Prazos e exclusão",
          "paragraphs": [
            "A confirmação e acesso serão respondidos de imediato em formato simplificado ou em até 15 dias por declaração completa, nos termos da LGPD. Outros pedidos estarão sujeitos aos prazos legais aplicáveis. O encerramento da conta solicitado pelo aplicativo ou canal oficial será processado em até 15 dias. Dados desnecessários serão eliminados ou anonimizados, preservadas hipóteses legais de conservação, transações pendentes e exercício regular de direitos. Eventual limitação será fundamentada. A exclusão da conta não implica renúncia a direitos."
          ]
        },
        {
          "heading": "Informações adicionais",
          "paragraphs": [
            "O tratamento, as bases legais, categorias de dados, compartilhamentos, geolocalização, segurança e direitos estão descritos na Política de Privacidade. Trata-se de página de orientação e acesso ao canal oficial, não de política de privacidade alternativa."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "termos-de-uso-clientes": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Cadastro e contratação",
          "paragraphs": [
            "A Plataforma destina-se a pessoas maiores de 18 anos. O Cliente fornece informações verdadeiras, mantém seus dados atualizados e protege suas credenciais. A validação e aprovação cadastral automatizadas ocorrem em até 24 horas, desde que os documentos e informações estejam completos e regulares. A aprovação de cadastro de terceiros não garante idoneidade, qualidade técnica ou resultado.",
            "Ao solicitar atendimento, informe descrição suficiente, endereço completo com número, contatos, materiais disponíveis, características da carga e demais informações solicitadas. Fotos ou comprovantes podem ser necessários. Serviços podem ser imediatos, agendados ou emergenciais, conforme disponibilidade. O ProntoAí aproxima Clientes e Parceiros; a aceitação de solicitações depende da disponibilidade e das condições da modalidade."
          ]
        },
        {
          "heading": "Preço e pagamento",
          "paragraphs": [
            "Serviços e Fretes apresentam valores de referência e negociação livre mediante propostas e contrapropostas. Entregas têm preço calculado pela Plataforma e, quando não houver aceite, a oferta pode ser aumentada em incrementos de 10%, com confirmação do Cliente. Entregas empresariais têm preço calculado pela Plataforma. O preço final, deslocamento discriminado quando aplicável, taxas e condições são informados antes da confirmação. Alterações relevantes requerem novo aceite. Pix e cartão são processados pelo Asaas; dinheiro, quando habilitado, é pago diretamente ao profissional."
          ]
        },
        {
          "heading": "Atendimento e direitos",
          "paragraphs": [
            "O Cliente deve oferecer condições seguras de acesso, respeitar os envolvidos e confirmar conclusão apenas quando efetivamente ocorrida. Pode avaliar o profissional e contestar ocorrências pelo suporte. Nos Serviços pagos eletronicamente há retenção operacional de 48 horas completas após conclusão, nos termos da Política de Garantia Operacional. O pagamento em dinheiro não oferece mecanismo direto de estorno ou retenção pela Plataforma, mas não afasta direitos legais.",
            "Cancelamentos, reembolsos, devoluções e ocorrências seguem as políticas específicas. A intermediação não elimina responsabilidades legalmente atribuídas ao ProntoAí, aos Parceiros ou a outros fornecedores."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "termos-de-uso-profissionais": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Cadastro e disponibilidade",
          "paragraphs": [
            "O Parceiro maior de 18 anos deve fornecer documentos verdadeiros, fotografia atual, qualificações, licenças e habilitação compatíveis com sua atividade, quando exigíveis. A validação e aprovação cadastral automatizadas ocorrem em até 24 horas, desde que informações e documentos estejam completos e regulares. Poderão ser solicitadas informações complementares. Não há reconhecimento facial biométrico atualmente. Certificados poderão gerar selos informativos; antecedentes poderão ser consultados quando pertinentes e legalmente permitidos, sem discriminação ilícita.",
            "O profissional independente pode escolher sua disponibilidade e aceitar ou recusar oportunidades, sem penalidade pela simples recusa ou ausência de resposta. Não há garantia de demanda, rendimento, exclusividade ou prioridade. Uma vez aceito o atendimento, deve cumprir as condições assumidas e registrar as etapas reais."
          ]
        },
        {
          "heading": "Ofertas e execução",
          "paragraphs": [
            "Nos Serviços e Fretes, o profissional pode negociar livremente a partir de valor de referência. Em Entregas, o preço é calculado pela Plataforma, inclusive eventual aumento de oferta pelo Cliente. As oportunidades informam as condições disponíveis, incluindo valor líquido previsto, distância e tempo estimado, quando aplicável. O profissional responde pela execução diligente, ferramentas, segurança, documentos fiscais, tributos e habilitações, sem afastar deveres legais de outros envolvidos. Não pode compartilhar conta, manipular evidências, desviar cobranças ou cobrar adicionais não aprovados. Em caso de risco ou incompatibilidade, deve interromper e comunicar o suporte."
          ]
        },
        {
          "heading": "Remuneração",
          "paragraphs": [
            "Comissões e tarifas são informadas previamente. Os pagamentos eletrônicos são processados pelo Asaas e os repasses são semanais conforme calendário do aplicativo. Nos Serviços, a retenção de 48 horas é integral, mesmo com avaliação positiva. Antecipações e repasses adicionais poderão ser tarifados. Nos pagamentos em dinheiro, o Parceiro quita a comissão por QR Code Pix em até 24 horas; se não quitar, novas solicitações em dinheiro ficam indisponíveis, permanecendo as eletrônicas, e a pendência comprovada poderá ser descontada do repasse semanal, com registro no extrato. A regularização restabelece a modalidade em dinheiro, ressalvadas outras restrições legítimas."
          ]
        },
        {
          "heading": "Qualidade e reputação",
          "paragraphs": [
            "O profissional pode manter portfólio conforme regras de perfil, sem dados de contato indevidos. Avaliações do profissional podem ser públicas; avaliações do Cliente são internas. Falhas, fraudes e infrações podem gerar medidas proporcionais, com possibilidade de revisão. Não há seguro próprio disponibilizado pelo ProntoAí; permanecem as responsabilidades legais e seguros obrigatórios quando aplicáveis. A natureza da relação depende da legislação e da prática efetiva."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "politica-de-servicos": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Solicitação e orçamento",
          "paragraphs": [
            "O Cliente informa a necessidade, endereço completo, condições de acesso, riscos, imagens necessárias e se dispõe do material. Serviços podem ser imediatos, agendados ou emergenciais, conforme disponibilidade. A Plataforma apresenta preço de referência; a negociação entre Cliente e profissional é livre, sem limite percentual. O orçamento final, incluindo deslocamento discriminado e execução, é confirmado antes da contratação."
          ]
        },
        {
          "heading": "Execução e materiais",
          "paragraphs": [
            "O profissional deve atuar com diligência, instrumentos adequados e habilitação exigível. O Cliente fornece acesso seguro e informações corretas. Materiais fornecidos pelo Cliente são de sua responsabilidade quanto à qualidade e adequação, ressalvado o dever de orientação do profissional. O profissional responde pelos materiais que fornece e por falhas de instalação; o comércio vendedor responde pelo produto nos termos da lei. A Plataforma não assume automaticamente a obrigação principal do executor ou vendedor, preservadas suas responsabilidades legais.",
            "Se forem necessários materiais ou serviços adicionais, o profissional apresenta orçamento pela Comanda. A execução adicional depende da aprovação prévia do Cliente e do pagamento pelo fluxo aplicável. Não poderão ser cobradas diferenças não autorizadas, inclusive sob pretexto de corrigir falha anterior quando a correção deva ser gratuita."
          ]
        },
        {
          "heading": "Cancelamento e conclusão",
          "paragraphs": [
            "A taxa de deslocamento discriminada integra as condições da contratação. Cancelamentos seguem a Política de Cancelamentos e Reembolsos: após deslocamento iniciado ou ausência do Cliente depois de 15 minutos de tolerância, poderá ser cobrada a taxa integral de deslocamento, quando cabível. Na desistência durante a execução, apura-se a parcela efetivamente prestada e as despesas autorizadas, respeitados os direitos legais. Registre a conclusão real e preserve evidências."
          ]
        },
        {
          "heading": "Reclamações e garantia operacional",
          "paragraphs": [
            "Em Serviços pagos eletronicamente, o valor permanece retido por 48 horas completas após a conclusão. Em caso de falha, o suporte pode analisar e acionar o profissional original para correção sem custo quando devida, encaminhar novo profissional ou viabilizar restituição ou abatimento cabível, preservando a escolha legal do consumidor. O prazo operacional não limita garantias legais. No dinheiro, o ProntoAí não detém o valor pago diretamente ao profissional, mas pode mediar e adotar medidas cabíveis."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "condicoes-de-garantia-operacional": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "O que está incluído",
          "paragraphs": [
            "A Garantia Operacional ProntoAí se aplica ao módulo Serviços quando contratado e pago por Pix ou cartão pela Plataforma. O valor permanece retido por 48 horas completas contadas do registro da conclusão, mesmo que o Cliente confirme ou avalie positivamente antes do fim do prazo. Sem contestação, torna-se elegível ao repasse semanal ou antecipação tarifada quando disponível. Não se trata de seguro, cobertura securitária, promessa de resultado técnico nem limitação das garantias legais."
          ]
        },
        {
          "heading": "Reclamação e retrabalho",
          "paragraphs": [
            "Se o problema decorrer de falha de execução, o Cliente pode comunicar o suporte, inclusive com fotos, descrição e comprovantes. Havendo contestação dentro das 48 horas, o valor controvertido permanece retido durante a análise. Confirmada a falha, o profissional original poderá ser acionado para correção sem custo adicional quando cabível, respeitada a escolha legal do consumidor entre as soluções aplicáveis. Se recusar ou não puder corrigir, o ProntoAí poderá encaminhar novo profissional ou viabilizar restituição total ou parcial, ou abatimento proporcional quando devido. O novo profissional poderá avaliar o valor de referência originalmente contratado e deslocamento e registrar eventual alteração pela Comanda. A correção de vício não pode impor custo adicional indevido ao Cliente. Novo problema independente da execução anterior será analisado separadamente. As partes podem solicitar revisão."
          ]
        },
        {
          "heading": "Pagamento em dinheiro",
          "paragraphs": [
            "Se o Cliente paga diretamente ao profissional, o ProntoAí não detém os valores e não dispõe do mesmo mecanismo de retenção e estorno. Poderá receber a reclamação, mediar correção ou devolução e adotar medidas administrativas cabíveis, preservadas as responsabilidades legais. Recomenda-se pagamento eletrônico pela Plataforma para acesso à proteção financeira adicional."
          ]
        },
        {
          "heading": "Direitos legais",
          "paragraphs": [
            "As 48 horas não constituem prazo máximo para reclamar nem reduzem direitos legais do consumidor. Reclamações posteriores, inclusive vícios ocultos, fraude ou problemas legalmente protegidos, serão analisadas conforme as normas aplicáveis. A Plataforma não oferece seguro próprio atualmente."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "politica-de-entregas": [
    {
      "version": "2.1",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Solicitação e preço",
          "paragraphs": [
            "Informe origem e destino completos, remetente, destinatário, contatos, conteúdo, valor, peso, dimensões e cuidados especiais. Escolha veículo compatível com o objeto. O preço é calculado pela Plataforma segundo o veículo e as condições da rota. Na ausência de aceite, o Cliente poderá aumentar progressivamente a oferta em incrementos de 10%, mediante confirmação. Adicionais disponíveis devem ser informados e aprovados.",
            "Recomenda-se o valor de mercadoria de até R$ 500,00 por entrega, independentemente do veículo. Trata-se de orientação de segurança, não de limite obrigatório de contratação ou indenização. Mercadorias superiores exigem avaliação de risco e conformidade com as condições de transporte."
          ]
        },
        {
          "heading": "Peso, dimensões e escolha do veículo",
          "paragraphs": [
            "Os parâmetros abaixo são referências operacionais recomendadas, não garantia de capacidade nem limites legais universais. A contratação depende da categoria habilitada, do veículo, equipamento, capacidade de carga útil, dimensões internas, abertura, distribuição de peso e regras legais aplicáveis. Prevalece sempre a condição mais restritiva. Informe o peso bruto (incluindo embalagens), a quantidade e as dimensões externas de cada volume. Não exceda a capacidade efetiva; quando necessário, selecione outro veículo ou modalidade. Medidas em comprimento × largura × altura.",
            "- Bicicleta — Até 3 kg — Conforme equipamento",
            "- Motocicleta — Até 10 kg — 35 × 40 × 30 cm",
            "- Carro hatch — Até 30 kg — Até 200 L",
            "- Carro sedan — Até 30 kg — Até 375 L",
            "Para cargas que não atendam às referências de Entregas, consulte modalidade ou veículo compatível, inclusive Fretes. Consulte [Padrões e Condições de Transporte](/padroes-de-transporte)."
          ]
        },
        {
          "heading": "Embalagem e aceitação da mercadoria",
          "paragraphs": [
            "O acondicionamento adequado é obrigatório. Não transporte carga solta, com risco de queda, vazamento, deslocamento ou que comprometa visibilidade, condução ou segurança. Utilize dispositivos de contenção e amarração apropriados, conforme a regulamentação aplicável; não use cordas como amarração de carga onde essa prática for vedada. O condutor verifica a fixação durante o percurso. Itens sujeitos a cuidados especiais só são admitidos quando legalmente permitidos e a modalidade estiver habilitada.",
            "As exigências específicas de acondicionamento e os motivos de recusa constam na [Política de Itens Proibidos e Condições de Transporte](/legal/politica-de-transporte-e-mercadorias).",
            "Antes de coletar, o profissional verifica externamente embalagem, condições aparentes, peso e dimensões informados e compatibilidade, sem abrir a embalagem sem motivo legítimo. Havendo risco ou divergência, registra o motivo e, quando possível, evidências fotográficas, comunica o suporte e recusa justificadamente a coleta. Não deve iniciar transporte inseguro. Após a coleta, mantenha a guarda e siga orientação de devolução ou destinação legal e autorizada, sem abandono.",
            "Eventual taxa por irregularidade imputável ao contratante será analisada conforme a Política de Cancelamentos e Reembolsos, as condições informadas na contratação e os direitos legais; não há cobrança automática por toda recusa. A responsabilidade de cada participante será apurada conforme a causa, sem exclusão de direitos legais."
          ]
        },
        {
          "heading": "Coleta, guarda e entrega",
          "paragraphs": [
            "O remetente deve acondicionar o objeto corretamente e declarar conteúdo e condições. O entregador verifica compatibilidade aparente, conserva a mercadoria e registra as etapas. A Plataforma poderá exigir fotos, código de segurança ou outro comprovante. O código deve ser utilizado somente no recebimento efetivo; entrega a terceiros ou portaria exige autorização e registro. A embalagem não deve ser aberta sem motivo legítimo. Itens ilícitos, proibidos ou incompatíveis não podem ser transportados."
          ]
        },
        {
          "heading": "Ausência e ocorrências",
          "paragraphs": [
            "Na chegada ao destino, registre o evento, tente contato e aguarde 10 minutos. Não sendo possível entregar, priorize devolução ao remetente; não perecíveis podem ser guardados temporariamente mediante autorização e perecíveis devem ser devolvidos quando viável ou descartados mediante autorização, registro e observância da lei. Retorno e deslocamento adicionais necessários poderão ser cobrados quando cabíveis, previamente informados, sem duplicidade. Se houver cancelamento após coleta, a guarda e destinação segura continuam obrigatórias.",
            "Extravio, avaria, fraude ou não entrega devem ser comunicados ao suporte com evidências disponíveis. Recomenda-se comunicar não entrega em até 24 horas da previsão, sem perda de direitos por reclamação posterior legalmente cabível. Não há seguro de carga próprio do ProntoAí. A apuração respeitará responsabilidades legais, inclusive os direitos de restituição e reparação, quando devidos. Aplicam-se as políticas de pagamentos e cancelamentos."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    },
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Solicitação e preço",
          "paragraphs": [
            "Informe origem e destino completos, remetente, destinatário, contatos, conteúdo, valor, peso, dimensões e cuidados especiais. Escolha veículo compatível com o objeto. O preço é calculado pela Plataforma segundo o veículo e as condições da rota. Na ausência de aceite, o Cliente poderá aumentar progressivamente a oferta em incrementos de 10%, mediante confirmação. Adicionais disponíveis devem ser informados e aprovados.",
            "Recomenda-se o valor de mercadoria de até R$ 500,00 por entrega, independentemente do veículo. Trata-se de orientação de segurança, não de limite obrigatório de contratação ou indenização. Mercadorias superiores exigem avaliação de risco e conformidade com as condições de transporte."
          ]
        },
        {
          "heading": "Coleta, guarda e entrega",
          "paragraphs": [
            "O remetente deve acondicionar o objeto corretamente e declarar conteúdo e condições. O entregador verifica compatibilidade aparente, conserva a mercadoria e registra as etapas. A Plataforma poderá exigir fotos, código de segurança ou outro comprovante. O código deve ser utilizado somente no recebimento efetivo; entrega a terceiros ou portaria exige autorização e registro. A embalagem não deve ser aberta sem motivo legítimo. Itens ilícitos, proibidos ou incompatíveis não podem ser transportados."
          ]
        },
        {
          "heading": "Ausência e ocorrências",
          "paragraphs": [
            "Na chegada ao destino, registre o evento, tente contato e aguarde 10 minutos. Não sendo possível entregar, priorize devolução ao remetente; não perecíveis podem ser guardados temporariamente mediante autorização e perecíveis devem ser devolvidos quando viável ou descartados mediante autorização, registro e observância da lei. Retorno e deslocamento adicionais necessários poderão ser cobrados quando cabíveis, previamente informados, sem duplicidade. Se houver cancelamento após coleta, a guarda e destinação segura continuam obrigatórias.",
            "Extravio, avaria, fraude ou não entrega devem ser comunicados ao suporte com evidências disponíveis. Recomenda-se comunicar não entrega em até 24 horas da previsão, sem perda de direitos por reclamação posterior legalmente cabível. Não há seguro de carga próprio do ProntoAí. A apuração respeitará responsabilidades legais, inclusive os direitos de restituição e reparação, quando devidos. Aplicam-se as políticas de pagamentos e cancelamentos."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "politica-de-fretes": [
    {
      "version": "2.2",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Solicitação e negociação",
          "paragraphs": [
            "O Cliente deve informar retirada e destino completos, remetente, destinatário, conteúdo, valor, peso, dimensões, tipo de veículo e necessidade de ajudantes, espera, carga ou descarga. O valor de referência considera as características informadas; Cliente e freteiro negociam livremente o preço, sem limite percentual. Adicionais devem ser informados e aprovados antes de serem cobrados.",
            "Recomenda-se valor de carga de até R$ 1.000,00 por frete, independentemente do veículo. Não constitui teto de contratação, seguro ou limite indenizatório. Carga de valor superior pode ser solicitada, observadas restrições legais e operacionais."
          ]
        },
        {
          "heading": "Peso, dimensões e escolha do veículo",
          "paragraphs": [
            "Os parâmetros abaixo são referências operacionais recomendadas, não garantia de capacidade nem limites legais universais. A contratação depende da categoria habilitada, do veículo, equipamento, capacidade de carga útil, dimensões internas, abertura, distribuição de peso e regras legais aplicáveis. Prevalece sempre a condição mais restritiva. Informe o peso bruto (incluindo embalagens), a quantidade e as dimensões externas de cada volume. Não exceda a capacidade efetiva; quando necessário, selecione outro veículo ou modalidade. Medidas em comprimento × largura × altura.",
            "- Carro hatch — Até 200 kg — Até 200 L",
            "- Carro sedan — Até 300 kg — Até 375 L",
            "- Utilitário / pickup — Até 500 kg — 180 × 130 × 110 cm",
            "- Van — Até 1.000 kg — 270 × 180 × 160 cm",
            "- Carreto / caminhão leve — Até 1.500 kg — 300 × 180 × 200 cm",
            "- Caminhão de maior capacidade — Conforme veículo — Conforme carroceria",
            "- Guincho plataforma — Conforme veículo — Conforme plataforma",
            "- Munck / guindaste — Conforme equipamento — Conforme capacidade operacional",
            "As categorias dependem da disponibilidade e habilitação. Para hatch e sedan no módulo Fretes, aplicam-se as referências desta tabela, diferentes das de Entregas. A capacidade de carga útil remanescente, descontados condutor, ocupantes e demais itens transportados, e o espaço efetivamente disponível prevalecem quando inferiores aos valores indicados. Bicicletas e motos, quando habilitadas para fretes, seguem as referências de Entregas ou as condições específicas previamente informadas. Consulte [Padrões e Condições de Transporte](/padroes-de-transporte)."
          ]
        },
        {
          "heading": "Carregamento, acondicionamento e recusa",
          "paragraphs": [
            "Informe antes da contratação quem realizará carga e descarga, disponibilidade de ajudantes, escadas, elevadores, restrições de acesso e necessidade de desmontagem ou equipamentos. A execução deverá respeitar as condições combinadas, a aptidão dos envolvidos e a segurança; adicionais dependem de informação e aceite prévios.",
            "O acondicionamento adequado é obrigatório. Não transporte carga solta, com risco de queda, vazamento, deslocamento ou que comprometa visibilidade, condução ou segurança. Utilize dispositivos de contenção e amarração apropriados, conforme a regulamentação aplicável; não use cordas como amarração de carga onde essa prática for vedada. O condutor verifica a fixação durante o percurso. Itens sujeitos a cuidados especiais só são admitidos quando legalmente permitidos e a modalidade estiver habilitada.",
            "As exigências específicas de embalagem e motivos de recusa constam na [Política de Itens Proibidos e Condições de Transporte](/legal/politica-de-transporte-e-mercadorias).",
            "Antes de coletar, o profissional verifica externamente embalagem, condições aparentes, peso e dimensões informados e compatibilidade, sem abrir a embalagem sem motivo legítimo. Havendo risco ou divergência, registra o motivo e, quando possível, evidências fotográficas, comunica o suporte e recusa justificadamente a coleta. Não deve iniciar transporte inseguro. Após a coleta, mantenha a guarda e siga orientação de devolução ou destinação legal e autorizada, sem abandono.",
            "Eventual taxa por irregularidade imputável ao contratante será analisada conforme a Política de Cancelamentos e Reembolsos, as condições informadas na contratação e os direitos legais; não há cobrança automática por toda recusa. A responsabilidade de cada participante será apurada conforme a causa, sem exclusão de direitos legais."
          ]
        },
        {
          "heading": "Regularidade e segurança",
          "paragraphs": [
            "O veículo deve ser compatível com carga e rota. O transportador deve manter habilitação, registros, licenças, documentos e seguros obrigatórios aplicáveis à atividade; o contratante fornece documentos fiscais ou declaração de conteúdo quando exigíveis. O ProntoAí não oferece seguro próprio de carga, acidente ou serviço atualmente. Isso não dispensa seguro obrigatório de quem a lei indicar como responsável pela contratação.",
            "O transportador registra início de coleta, coleta concluída, rota e entrega, protege a carga e não a abandona. Só deverá entregá-la a destinatário ou terceiro autorizado, com a comprovação aplicável. Em pane ou impossibilidade de continuidade, comunicar suporte e seguir alternativa segura de transferência autorizada, devolução ou outra destinação legítima; capacidade, compatibilidade e segurança condicionam a substituição."
          ]
        },
        {
          "heading": "Ausência, cancelamento e avaria",
          "paragraphs": [
            "Na ausência do responsável no destino, registrar chegada, tentar contato e aguardar 10 minutos. Priorizar devolução ao remetente ou guarda temporária autorizada de não perecíveis; para perecíveis, retorno quando viável ou descarte documentado e autorizado conforme a lei. Retorno adicional poderá ser cobrado quando cabível, informado e sem duplicidade. Cancelamento após coleta não extingue deveres de guarda e destinação. Comunicar avaria, não entrega, extravio ou fraude ao suporte, preservando evidências. Aplicam-se as políticas de cancelamentos e repasses, sem limitação de direitos legais."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    },
    {
      "version": "2.1",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Solicitação e negociação",
          "paragraphs": [
            "O Cliente deve informar retirada e destino completos, remetente, destinatário, conteúdo, valor, peso, dimensões, tipo de veículo e necessidade de ajudantes, espera, carga ou descarga. O valor de referência considera as características informadas; Cliente e freteiro negociam livremente o preço, sem limite percentual. Adicionais devem ser informados e aprovados antes de serem cobrados.",
            "Recomenda-se valor de carga de até R$ 1.000,00 por frete, independentemente do veículo. Não constitui teto de contratação, seguro ou limite indenizatório. Carga de valor superior pode ser solicitada, observadas restrições legais e operacionais."
          ]
        },
        {
          "heading": "Peso, dimensões e escolha do veículo",
          "paragraphs": [
            "Os parâmetros abaixo são referências operacionais recomendadas, não garantia de capacidade nem limites legais universais. A contratação depende da categoria habilitada, do veículo, equipamento, capacidade de carga útil, dimensões internas, abertura, distribuição de peso e regras legais aplicáveis. Prevalece sempre a condição mais restritiva. Informe o peso bruto (incluindo embalagens), a quantidade e as dimensões externas de cada volume. Não exceda a capacidade efetiva; quando necessário, selecione outro veículo ou modalidade. Medidas em comprimento × largura × altura.",
            "- Utilitário / pickup — Até 500 kg — 180 × 130 × 110 cm",
            "- Van — Até 1.000 kg — 270 × 180 × 160 cm",
            "- Carreto / caminhão leve — Até 1.500 kg — 300 × 180 × 200 cm",
            "- Caminhão de maior capacidade — Conforme veículo — Conforme carroceria",
            "- Guincho plataforma — Conforme veículo — Conforme plataforma",
            "- Munck / guindaste — Conforme equipamento — Conforme capacidade operacional",
            "As categorias dependem da disponibilidade e habilitação. Bicicletas, motos e carros, quando habilitados para fretes, seguem as referências de Entregas ou as condições específicas previamente informadas, sempre dentro da capacidade legal e efetiva. Consulte [Padrões e Condições de Transporte](/padroes-de-transporte)."
          ]
        },
        {
          "heading": "Carregamento, acondicionamento e recusa",
          "paragraphs": [
            "Informe antes da contratação quem realizará carga e descarga, disponibilidade de ajudantes, escadas, elevadores, restrições de acesso e necessidade de desmontagem ou equipamentos. A execução deverá respeitar as condições combinadas, a aptidão dos envolvidos e a segurança; adicionais dependem de informação e aceite prévios.",
            "O acondicionamento adequado é obrigatório. Não transporte carga solta, com risco de queda, vazamento, deslocamento ou que comprometa visibilidade, condução ou segurança. Utilize dispositivos de contenção e amarração apropriados, conforme a regulamentação aplicável; não use cordas como amarração de carga onde essa prática for vedada. O condutor verifica a fixação durante o percurso. Itens sujeitos a cuidados especiais só são admitidos quando legalmente permitidos e a modalidade estiver habilitada.",
            "As exigências específicas de embalagem e motivos de recusa constam na [Política de Itens Proibidos e Condições de Transporte](/legal/politica-de-transporte-e-mercadorias).",
            "Antes de coletar, o profissional verifica externamente embalagem, condições aparentes, peso e dimensões informados e compatibilidade, sem abrir a embalagem sem motivo legítimo. Havendo risco ou divergência, registra o motivo e, quando possível, evidências fotográficas, comunica o suporte e recusa justificadamente a coleta. Não deve iniciar transporte inseguro. Após a coleta, mantenha a guarda e siga orientação de devolução ou destinação legal e autorizada, sem abandono.",
            "Eventual taxa por irregularidade imputável ao contratante será analisada conforme a Política de Cancelamentos e Reembolsos, as condições informadas na contratação e os direitos legais; não há cobrança automática por toda recusa. A responsabilidade de cada participante será apurada conforme a causa, sem exclusão de direitos legais."
          ]
        },
        {
          "heading": "Regularidade e segurança",
          "paragraphs": [
            "O veículo deve ser compatível com carga e rota. O transportador deve manter habilitação, registros, licenças, documentos e seguros obrigatórios aplicáveis à atividade; o contratante fornece documentos fiscais ou declaração de conteúdo quando exigíveis. O ProntoAí não oferece seguro próprio de carga, acidente ou serviço atualmente. Isso não dispensa seguro obrigatório de quem a lei indicar como responsável pela contratação.",
            "O transportador registra início de coleta, coleta concluída, rota e entrega, protege a carga e não a abandona. Só deverá entregá-la a destinatário ou terceiro autorizado, com a comprovação aplicável. Em pane ou impossibilidade de continuidade, comunicar suporte e seguir alternativa segura de transferência autorizada, devolução ou outra destinação legítima; capacidade, compatibilidade e segurança condicionam a substituição."
          ]
        },
        {
          "heading": "Ausência, cancelamento e avaria",
          "paragraphs": [
            "Na ausência do responsável no destino, registrar chegada, tentar contato e aguardar 10 minutos. Priorizar devolução ao remetente ou guarda temporária autorizada de não perecíveis; para perecíveis, retorno quando viável ou descarte documentado e autorizado conforme a lei. Retorno adicional poderá ser cobrado quando cabível, informado e sem duplicidade. Cancelamento após coleta não extingue deveres de guarda e destinação. Comunicar avaria, não entrega, extravio ou fraude ao suporte, preservando evidências. Aplicam-se as políticas de cancelamentos e repasses, sem limitação de direitos legais."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    },
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Solicitação e negociação",
          "paragraphs": [
            "O Cliente deve informar retirada e destino completos, remetente, destinatário, conteúdo, valor, peso, dimensões, tipo de veículo e necessidade de ajudantes, espera, carga ou descarga. O valor de referência considera as características informadas; Cliente e freteiro negociam livremente o preço, sem limite percentual. Adicionais devem ser informados e aprovados antes de serem cobrados.",
            "Recomenda-se valor de carga de até R$ 1.000,00 por frete, independentemente do veículo. Não constitui teto de contratação, seguro ou limite indenizatório. Carga de valor superior pode ser solicitada, observadas restrições legais e operacionais."
          ]
        },
        {
          "heading": "Regularidade e segurança",
          "paragraphs": [
            "O veículo deve ser compatível com carga e rota. O transportador deve manter habilitação, registros, licenças, documentos e seguros obrigatórios aplicáveis à atividade; o contratante fornece documentos fiscais ou declaração de conteúdo quando exigíveis. O ProntoAí não oferece seguro próprio de carga, acidente ou serviço atualmente. Isso não dispensa seguro obrigatório de quem a lei indicar como responsável pela contratação.",
            "O transportador registra início de coleta, coleta concluída, rota e entrega, protege a carga e não a abandona. Só deverá entregá-la a destinatário ou terceiro autorizado, com a comprovação aplicável. Em pane ou impossibilidade de continuidade, comunicar suporte e seguir alternativa segura de transferência autorizada, devolução ou outra destinação legítima; capacidade, compatibilidade e segurança condicionam a substituição."
          ]
        },
        {
          "heading": "Ausência, cancelamento e avaria",
          "paragraphs": [
            "Na ausência do responsável no destino, registrar chegada, tentar contato e aguardar 10 minutos. Priorizar devolução ao remetente ou guarda temporária autorizada de não perecíveis; para perecíveis, retorno quando viável ou descarte documentado e autorizado conforme a lei. Retorno adicional poderá ser cobrado quando cabível, informado e sem duplicidade. Cancelamento após coleta não extingue deveres de guarda e destinação. Comunicar avaria, não entrega, extravio ou fraude ao suporte, preservando evidências. Aplicam-se as políticas de cancelamentos e repasses, sem limitação de direitos legais."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "politica-de-transporte-e-mercadorias": [
    {
      "version": "2.1",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Itens não aceitos",
          "paragraphs": [
            "Não solicite transporte de mercadorias ilícitas, roubadas, de circulação proibida, drogas ilícitas, explosivos, armas ou munições sem autorização, materiais perigosos sem habilitação e condições legalmente exigidas, ou qualquer item vedado pela legislação e pelas regras apresentadas antes da contratação. Não declare conteúdo falso nem utilize categorias ou veículos incompatíveis. O transportador pode recusar carga que represente risco, divergência relevante ou irregularidade, comunicando os motivos ao suporte."
          ]
        },
        {
          "heading": "Itens condicionados",
          "paragraphs": [
            "Produtos perecíveis, alimentos, frágeis, medicamentos, bebidas, volumes de grande peso ou dimensões e itens sujeitos a regras especiais só poderão ser aceitos quando a categoria estiver habilitada, o transporte for permitido e as condições legais, sanitárias, de acondicionamento e segurança forem atendidas. O remetente informa essas características e providencia embalagem adequada. O transportador deve observar suas obrigações de guarda e diligência. Não se admite superar a capacidade do veículo ou transportar carga sem os documentos, licenças ou seguros obrigatórios aplicáveis."
          ]
        },
        {
          "heading": "Peso e dimensões",
          "paragraphs": [
            "Os parâmetros abaixo são referências operacionais recomendadas, não garantia de capacidade nem limites legais universais. A contratação depende da categoria habilitada, do veículo, equipamento, capacidade de carga útil, dimensões internas, abertura, distribuição de peso e regras legais aplicáveis. Prevalece sempre a condição mais restritiva. Informe o peso bruto (incluindo embalagens), a quantidade e as dimensões externas de cada volume. Não exceda a capacidade efetiva; quando necessário, selecione outro veículo ou modalidade. Medidas em comprimento × largura × altura.",
            "Consulte as tabelas na [Política de Entregas](/legal/politica-de-entregas), na [Política de Fretes](/legal/politica-de-fretes) e em [Padrões e Condições de Transporte](/padroes-de-transporte)."
          ]
        },
        {
          "heading": "Acondicionamento obrigatório",
          "paragraphs": [
            "O acondicionamento adequado é obrigatório. Não transporte carga solta, com risco de queda, vazamento, deslocamento ou que comprometa visibilidade, condução ou segurança. Utilize dispositivos de contenção e amarração apropriados, conforme a regulamentação aplicável; não use cordas como amarração de carga onde essa prática for vedada. O condutor verifica a fixação durante o percurso. Itens sujeitos a cuidados especiais só são admitidos quando legalmente permitidos e a modalidade estiver habilitada.",
            "- Documentos — Envelope fechado e protegido contra umidade.",
            "- Mercadorias em geral — Embalagem resistente, fechada e adequada à mercadoria.",
            "- Produtos frágeis — Proteção interna contra impactos, preenchimento de espaços vazios e identificação de fragilidade.",
            "- Líquidos permitidos — Recipientes vedados, protegidos contra vazamentos e acomodados de forma segura.",
            "- Alimentos e perecíveis — Embalagem fechada, higiênica, apropriada ao alimento e à conservação necessária; frutas e outros perecíveis devem estar protegidos contra esmagamento e contaminação.",
            "- Eletrônicos — Proteção contra impactos, umidade e movimentação; embalagem original ou equivalente quando adequada.",
            "- Vidros e espelhos — Proteção reforçada nas superfícies e quinas, identificação de fragilidade e contenção compatível.",
            "- Móveis — Proteção de superfícies, quinas e componentes soltos; desmontagem quando necessária e combinada.",
            "- Eletrodomésticos — Proteção e posição de transporte conforme orientação do fabricante.",
            "- Materiais de construção — Embalagem ou contenção apropriada ao peso, formato e características do material.",
            "- Cargas volumosas — Proteção, contenção e fixação adequadas, com veículo compatível.",
            "- Refrigerados e congelados — Acondicionamento com conservação adequada durante todo o trajeto, somente nas modalidades habilitadas."
          ]
        },
        {
          "heading": "Responsabilidades pela carga",
          "paragraphs": [
            "- Remetente ou comércio — Declarar conteúdo, quantidade, valor, peso e dimensões reais; embalar, sinalizar fragilidade, informar cuidados, acessos e necessidade de ajudantes, e fornecer documentação exigível.",
            "- Entregador ou freteiro — Verificar a embalagem externamente e a compatibilidade aparente; acomodar, distribuir e fixar a carga com dispositivos adequados; preservar a segurança, guarda e integridade durante o transporte e registrar ocorrências.",
            "- ProntoAí — Disponibilizar tecnologia de intermediação, informações, registros e atendimento; analisar ocorrências e observar as responsabilidades legalmente atribuídas à Plataforma.",
            "Informe antes da contratação quem realizará carga e descarga, disponibilidade de ajudantes, escadas, elevadores, restrições de acesso e necessidade de desmontagem ou equipamentos. A execução deverá respeitar as condições combinadas, a aptidão dos envolvidos e a segurança; adicionais dependem de informação e aceite prévios."
          ]
        },
        {
          "heading": "Inspeção e direito de recusa",
          "paragraphs": [
            "Antes de coletar, o profissional verifica externamente embalagem, condições aparentes, peso e dimensões informados e compatibilidade, sem abrir a embalagem sem motivo legítimo. Havendo risco ou divergência, registra o motivo e, quando possível, evidências fotográficas, comunica o suporte e recusa justificadamente a coleta. Não deve iniciar transporte inseguro. Após a coleta, mantenha a guarda e siga orientação de devolução ou destinação legal e autorizada, sem abandono.",
            "- Embalagem inadequada, aberta, danificada ou com vazamento que comprometa a segurança.",
            "- Peso, dimensões, quantidade ou conteúdo com divergência relevante em relação à solicitação.",
            "- Carga incompatível com veículo, equipamento, acesso ou rota, ou que não possa ser fixada com segurança.",
            "- Mercadoria proibida ou restrita sem condições legais ou operacionais atendidas.",
            "- Ausência de documentação, licença ou seguro obrigatório aplicável.",
            "- Carregamento ou descarregamento sem condições seguras.",
            "Eventual taxa por irregularidade imputável ao contratante será analisada conforme a Política de Cancelamentos e Reembolsos, as condições informadas na contratação e os direitos legais; não há cobrança automática por toda recusa. A responsabilidade de cada participante será apurada conforme a causa, sem exclusão de direitos legais."
          ]
        },
        {
          "heading": "Valores e evidências",
          "paragraphs": [
            "Recomenda-se mercadoria de até R$ 500,00 em Entregas e R$ 1.000,00 em Fretes, independentemente do veículo; não são limites contratuais nem de indenização. Declare o valor real; a ausência de seguro próprio do ProntoAí não elimina responsabilidade legal. Fotografias, comprovantes e código de segurança poderão ser exigidos conforme modalidade. Se houver divergência, risco ou item proibido, interrompa o fluxo quando seguro e acione o suporte. Após coleta, mantenha a guarda até devolução ou destinação legal e autorizada. Não abandone nem descarte arbitrariamente a carga."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    },
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Itens não aceitos",
          "paragraphs": [
            "Não solicite transporte de mercadorias ilícitas, roubadas, de circulação proibida, drogas ilícitas, explosivos, armas ou munições sem autorização, materiais perigosos sem habilitação e condições legalmente exigidas, ou qualquer item vedado pela legislação e pelas regras apresentadas antes da contratação. Não declare conteúdo falso nem utilize categorias ou veículos incompatíveis. O transportador pode recusar carga que represente risco, divergência relevante ou irregularidade, comunicando os motivos ao suporte."
          ]
        },
        {
          "heading": "Itens condicionados",
          "paragraphs": [
            "Produtos perecíveis, alimentos, frágeis, medicamentos, bebidas, volumes de grande peso ou dimensões e itens sujeitos a regras especiais só poderão ser aceitos quando a categoria estiver habilitada, o transporte for permitido e as condições legais, sanitárias, de acondicionamento e segurança forem atendidas. O remetente informa essas características e providencia embalagem adequada. O transportador deve observar suas obrigações de guarda e diligência. Não se admite superar a capacidade do veículo ou transportar carga sem os documentos, licenças ou seguros obrigatórios aplicáveis."
          ]
        },
        {
          "heading": "Valores e evidências",
          "paragraphs": [
            "Recomenda-se mercadoria de até R$ 500,00 em Entregas e R$ 1.000,00 em Fretes, independentemente do veículo; não são limites contratuais nem de indenização. Declare o valor real; a ausência de seguro próprio do ProntoAí não elimina responsabilidade legal. Fotografias, comprovantes e código de segurança poderão ser exigidos conforme modalidade. Se houver divergência, risco ou item proibido, interrompa o fluxo quando seguro e acione o suporte. Após coleta, mantenha a guarda até devolução ou destinação legal e autorizada. Não abandone nem descarte arbitrariamente a carga."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "termos-de-uso-empresas-e-comercios": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Adesão e modalidades",
          "paragraphs": [
            "O representante deve possuir poderes para vincular a empresa, informar CNPJ e documentação aplicável e manter dados atualizados. As condições aplicáveis, inclusive a mensalidade do plano de Gestão de Equipes, limites, renovação e cancelamento, são apresentadas antes da contratação. A empresa pode utilizar as modalidades habilitadas.",
            "- Entrega sob demanda: solicitar transportadores para pedidos próprios, sem venda pela Plataforma, conforme limites do plano e preço calculado pelo ProntoAí.",
            "- Venda com entrega: Cliente acessa o perfil do comércio, descreve o produto desejado sem catálogo, recebe proposta da empresa, confirma e paga. O comércio pode negociar livremente o produto; o preço do transporte intermediado é calculado pela Plataforma. Pode usar entregador próprio ou solicitar entrega ProntoAí.",
            "- Gestão de equipes: a empresa convida e vincula colaboradores, aceita múltiplas solicitações simultâneas conforme capacidade e plano, distribui atividades e acompanha execução. A funcionalidade não garante preferência, demanda ou rendimento."
          ]
        },
        {
          "heading": "Cobranças e repasses",
          "paragraphs": [
            "Na gestão de equipes, aplica-se mensalidade conforme o plano, sem comissão adicional sobre os serviços executados pela equipe. Na entrega sob demanda e venda com entrega, não há mensalidade específica da modalidade; poderão incidir taxas de transação financeira e comissão pelo transporte intermediado; não há comissão sobre o preço do produto. Na entrega com colaborador próprio, não incide comissão de entrega ProntoAí. O processamento financeiro e repasses seguem a política de pagamentos e o arranjo contratado, com calendário semanal."
          ]
        },
        {
          "heading": "Obrigações da empresa",
          "paragraphs": [
            "A empresa vendedora ou executora responde por oferta, estoque, preço, nota fiscal, qualidade, atendimento, restituições legalmente devidas e demais obrigações próprias. A empresa administra seus colaboradores, habilitações, permissões, segurança e remuneração, bem como obrigações trabalhistas e fiscais cabíveis. É responsável pela distribuição interna e pelo desligamento de acessos, sem excluir responsabilidades legalmente atribuídas ao ProntoAí.",
            "Dados de Clientes, representantes e colaboradores devem ser usados apenas para cumprir solicitações, gerir atividades e atender obrigações legais. As partes cooperam na solução de reclamações e incidentes, restringindo acessos. As funções de controlador e operador variam conforme finalidade concreta e contrato empresarial."
          ]
        },
        {
          "heading": "Encerramento",
          "paragraphs": [
            "Avisos, alterações, inadimplemento, restrições e cancelamento seguem as condições contratadas, previamente informadas, e a legislação. Encerramento não extingue pedidos em andamento, obrigações financeiras ou direitos anteriores. A empresa poderá contestar decisões pelo suporte."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "condicoes-de-uso-colaboradores": [
    {
      "version": "2.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "",
          "paragraphs": [
            "Estas condições complementam os [Termos Gerais de Uso](/legal/termos-gerais-de-uso) e a [Política de Privacidade](/legal/politica-de-privacidade), conforme a modalidade e o perfil. Os direitos legais prevalecem. Consulte a [Central Jurídica](/legal) para as demais condições aplicáveis."
          ]
        },
        {
          "heading": "Vínculo e acesso",
          "paragraphs": [
            "O colaborador maior de 18 anos utiliza o aplicativo mediante convite da empresa vinculada ao Operation e validação cadastral automatizada, com prazo de até 24 horas quando documentos e informações completos e regulares. O acesso empresarial não altera por si só a natureza jurídica da relação com a empresa."
          ]
        },
        {
          "heading": "Permissões e execução",
          "paragraphs": [
            "O colaborador acessa as solicitações e funcionalidades autorizadas pela empresa, registra deslocamento, início, andamento e conclusão e reporta impedimentos, ocorrências ou riscos à empresa e ao suporte, quando necessário. Deve respeitar escopo, habilitações, segurança, Código de Conduta e deveres de confidencialidade. Não pode compartilhar conta, utilizar dados de pedidos alheios ou exigir pagamentos não autorizados."
          ]
        },
        {
          "heading": "Dados e remuneração",
          "paragraphs": [
            "Dados dos Clientes e demais envolvidos devem ser empregados somente na execução da atividade autorizada, sem divulgação ou uso comercial independente. A empresa administra acessos e responde pela remuneração e obrigações decorrentes de sua relação com o colaborador, observadas as responsabilidades legais de cada envolvido."
          ]
        },
        {
          "heading": "Desligamento",
          "paragraphs": [
            "O desligamento empresarial encerra as permissões correspondentes, sem eliminar obrigações anteriores. A exclusão da conta pessoal pode ser solicitada pelos canais oficiais, com processamento em até 15 dias e conservação legalmente permitida. Eventual atuação independente está sujeita às condições do perfil correspondente."
          ]
        },
        {
          "heading": "Atendimento",
          "paragraphs": [
            "Aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ],
  "politica-de-produtos-restritos": [
    {
      "version": "1.2",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "1 Finalidade e aplicação",
          "paragraphs": [
            "Esta Política disciplina a solicitação, oferta, negociação, venda e entrega de produtos por meio da modalidade Venda com Entrega do ProntoAí Empresas (Operation OPs). Aplica-se a clientes, empresas e comércios parceiros, seus colaboradores e transportadores, conforme sua participação na operação. Integra os Termos Gerais de Uso e as condições empresariais, sem afastar os direitos assegurados pela legislação.",
            "O cliente descreve o produto desejado e o estabelecimento apresenta a proposta, sem catálogo de produtos na Plataforma. A ausência de catálogo não autoriza a oferta de itens proibidos nem dispensa a informação adequada sobre os itens negociados. Esta Política também se aplica a descrições, propostas, mensagens, imagens e demais recursos disponíveis. O transporte deve cumprir, adicionalmente, a Política de Itens Proibidos e Condições de Transporte."
          ]
        },
        {
          "heading": "2 Produtos não admitidos na Plataforma",
          "paragraphs": [
            "Não é permitida a intermediação comercial das categorias abaixo, inclusive quando a venda de um item específico possa ser autorizada fora da Plataforma por regime próprio:",
            "- Produtos ilícitos ou irregulares: drogas ilícitas, mercadorias roubadas, furtadas, contrabandeadas, falsificadas ou pirateadas; produtos cuja origem lícita não possa ser demonstrada; itens objeto de proibição ou recolhimento oficial.",
            "- Armas e materiais de risco: armas de fogo, munições, explosivos, fogos de artifício, materiais radioativos, substâncias ilícitas ou sujeitas a controle especial incompatível com a operação.",
            "- Tabaco e similares: cigarros, charutos e outros produtos fumígenos; dispositivos eletrônicos para fumar, refis, componentes e acessórios destinados a esses dispositivos.",
            "- Animais e patrimônio protegido: animais vivos, fauna silvestre, espécies protegidas e itens de origem animal ou vegetal cuja circulação seja vedada; patrimônio cultural comercializado irregularmente.",
            "- Outras operações incompatíveis: medicamentos sujeitos a controle especial, documentos ou credenciais de terceiros, instrumentos de fraude, dados pessoais comercializados irregularmente, valores monetários, cartões ou créditos utilizados como substitutos indevidos de dinheiro e produtos cuja venda exija controles não disponíveis na Plataforma.",
            "A lista é exemplificativa. A Plataforma poderá impedir produtos que violem a lei, esta Política ou as condições operacionais previamente informadas."
          ]
        },
        {
          "heading": "3 Produtos sujeitos a condições especiais",
          "paragraphs": [
            "As categorias a seguir só podem ser negociadas quando a funcionalidade correspondente estiver habilitada, o estabelecimento estiver devidamente regularizado e todos os controles legais, sanitários, de segurança e de entrega aplicáveis estiverem disponíveis. Sem essas condições, a operação não poderá ser concluída pela Plataforma.",
            "- Bebidas alcoólicas: somente por estabelecimento apto à comercialização, para comprador e destinatário maiores de 18 anos. A entrega depende da confirmação de idade por documento oficial, quando necessária, e deve ser recusada se houver dúvida não resolvida, ausência de confirmação ou destinatário menor de idade. Não se admite deixar a bebida sem entrega a adulto identificado. O cadastro de maioridade, por si só, não substitui a verificação exigível na operação. Não haverá habilitação dessa categoria sem fluxo efetivo de controle de idade.",
            "- Farmácias e produtos de saúde: produtos de higiene, cosméticos e demais itens de comercialização regular podem ser ofertados por estabelecimentos habilitados, respeitadas as exigências sanitárias. Medicamentos, inclusive os isentos de prescrição e produtos sujeitos a receita, não serão negociados pelo ProntoAí até que exista modalidade específica juridicamente validada, compatível com a regulamentação da Anvisa e com os requisitos de dispensação remota. Medicamentos sujeitos a controle especial permanecem vedados nesta Política.",
            "- Alimentos e perecíveis: alimentos preparados, refrigerados, congelados ou de origem animal exigem procedência regular, informações sobre composição e alergênicos quando aplicáveis, validade, condições sanitárias, acondicionamento seguro e conservação adequada ao longo da entrega. Não se admite alimento impróprio ao consumo, vencido ou com cadeia de conservação comprometida.",
            "- Produtos químicos e materiais de construção: tintas, impermeabilizantes, saneantes, produtos de limpeza, baterias e outros materiais devem ser legalmente regularizados quando exigido. Produtos classificados como perigosos, que necessitem de transporte especializado ou habilitação específica, só poderão ser considerados em modalidade expressamente habilitada e legalmente compatível, ressalvadas as proibições do item 2. A entrega convencional não pode ser usada para contornar essas exigências.",
            "- Eletrônicos, móveis e mercadorias volumosas ou frágeis: a comercialização não é proibida apenas pelo tamanho, peso, fragilidade ou preço. A entrega exige veículo, capacidade e embalagem adequados e cumprimento das condições de segurança e de transporte. Produtos com valor superior aos valores recomendados não adquirem cobertura securitária por esse motivo.",
            "Os valores recomendados para mercadorias transportadas pelo ProntoAí são R$ 500,00 em Entregas e R$ 1.000,00 em Fretes. São orientações de segurança e não limites de valor de venda, contratação ou indenização. O valor real deverá ser informado quando solicitado. O ProntoAí não oferece seguro próprio atualmente."
          ]
        },
        {
          "heading": "4 Obrigações do estabelecimento e do cliente",
          "paragraphs": [
            "O estabelecimento deve informar com clareza, antes da confirmação da compra, o produto, as características relevantes, marca ou especificação quando aplicável, quantidade, disponibilidade, preço, despesas de entrega, condições de conservação, restrições, prazo estimado e demais informações legalmente exigidas. Deve obter a aprovação do cliente antes de substituir produto ou alterar condições relevantes.",
            "O estabelecimento responde pela legitimidade da oferta, regularidade e origem do produto, licenças, autorizações, documentos fiscais quando exigíveis, qualidade, validade, preparo, embalagem, instruções de manuseio, garantias legais e atendimento de suas obrigações de fornecedor. Deve suspender ofertas de item irregular ou recolhido e cooperar com o atendimento e as autoridades competentes.",
            "O cliente deve fornecer informações verdadeiras, confirmar a proposta e observar as restrições aplicáveis. Não pode solicitar produto proibido, ocultar seu conteúdo ou induzir o estabelecimento ou transportador a descumprir esta Política."
          ]
        },
        {
          "heading": "5 Entrega e incompatibilidade operacional",
          "paragraphs": [
            "O estabelecimento pode usar entregador próprio ou contratar entrega intermediada pelo ProntoAí, conforme a funcionalidade habilitada. Em ambas as hipóteses, continuam aplicáveis as exigências legais desta Política. Na entrega intermediada, devem ser observadas as políticas de Entregas, Fretes e Transporte e as condições do veículo contratado.",
            "O transportador poderá recusar a coleta diante de risco, item proibido, embalagem inadequada, divergência relevante ou incompatibilidade com o veículo, registrando o motivo pelos canais disponíveis. Após a coleta, deverá preservar a guarda e comunicar o suporte para orientação sobre devolução ou destinação legal e segura, sem abandono ou descarte arbitrário.",
            "Para entregas intermediadas, o estabelecimento deve declarar peso, dimensões e conteúdo reais e cumprir o padrão obrigatório de acondicionamento, inclusive conservação e proteção apropriadas, conforme a [Política de Itens Proibidos e Condições de Transporte](/legal/politica-de-transporte-e-mercadorias) e o guia [Padrões e Condições de Transporte](/padroes-de-transporte). A aceitação depende de veículo e modalidade compatíveis; a recusa justificada e eventuais cobranças seguem as políticas de transporte e cancelamento, preservados os direitos legais."
          ]
        },
        {
          "heading": "6 Ocorrências e medidas de proteção",
          "paragraphs": [
            "Em caso de oferta irregular, suspeita fundamentada de fraude, risco sanitário, descumprimento ou ordem de autoridade competente, a Plataforma poderá impedir a negociação, cancelar a solicitação quando cabível, remover ofertas, restringir funcionalidades, suspender ou encerrar a conta, conforme gravidade e regras aplicáveis. Medidas urgentes poderão ser adotadas para evitar dano; haverá comunicação e possibilidade de contestação pelo suporte quando cabível.",
            "O atendimento analisará pedidos de restituição e conflitos conforme os Termos Gerais, a Política de Cancelamentos e Reembolsos e a legislação. Não será aplicada taxa de cancelamento ao cliente em razão de irregularidade imputável ao fornecedor ou à Plataforma, nem quando a legislação determinar a restituição integral. A Garantia Operacional de 48 horas do módulo Serviços não substitui as garantias legais dos produtos comercializados."
          ]
        },
        {
          "heading": "7 Responsabilidades e vigência",
          "paragraphs": [
            "O ProntoAí disponibiliza tecnologia de intermediação e não é, por essa razão, fabricante, vendedor ou prestador direto de todos os serviços negociados. Cada participante responde por suas atividades, sem excluir as responsabilidades legalmente atribuídas à Plataforma. Alterações relevantes desta Política serão informadas pelos canais oficiais, observadas as regras legais e contratuais; restrições legais supervenientes serão aplicadas conforme exigido.",
            "Atendimento: pelo aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    },
    {
      "version": "1.1",
      "effectiveDate": "2026-12-19",
      "publishedDate": "2026-12-19",
      "sections": [
        {
          "heading": "1 Finalidade e aplicação",
          "paragraphs": [
            "Esta Política disciplina a solicitação, oferta, negociação, venda e entrega de produtos por meio da modalidade Venda com Entrega do ProntoAí Empresas (Operation OPs). Aplica-se a clientes, empresas e comércios parceiros, seus colaboradores e transportadores, conforme sua participação na operação. Integra os Termos Gerais de Uso e as condições empresariais, sem afastar os direitos assegurados pela legislação.",
            "O cliente descreve o produto desejado e o estabelecimento apresenta a proposta, sem catálogo de produtos na Plataforma. A ausência de catálogo não autoriza a oferta de itens proibidos nem dispensa a informação adequada sobre os itens negociados. Esta Política também se aplica a descrições, propostas, mensagens, imagens e demais recursos disponíveis. O transporte deve cumprir, adicionalmente, a Política de Itens Proibidos e Condições de Transporte."
          ]
        },
        {
          "heading": "2 Produtos não admitidos na Plataforma",
          "paragraphs": [
            "Não é permitida a intermediação comercial das categorias abaixo, inclusive quando a venda de um item específico possa ser autorizada fora da Plataforma por regime próprio:",
            "- Produtos ilícitos ou irregulares: drogas ilícitas, mercadorias roubadas, furtadas, contrabandeadas, falsificadas ou pirateadas; produtos cuja origem lícita não possa ser demonstrada; itens objeto de proibição ou recolhimento oficial.",
            "- Armas e materiais de risco: armas de fogo, munições, explosivos, fogos de artifício, materiais radioativos, substâncias ilícitas ou sujeitas a controle especial incompatível com a operação.",
            "- Tabaco e similares: cigarros, charutos e outros produtos fumígenos; dispositivos eletrônicos para fumar, refis, componentes e acessórios destinados a esses dispositivos.",
            "- Animais e patrimônio protegido: animais vivos, fauna silvestre, espécies protegidas e itens de origem animal ou vegetal cuja circulação seja vedada; patrimônio cultural comercializado irregularmente.",
            "- Outras operações incompatíveis: medicamentos sujeitos a controle especial, documentos ou credenciais de terceiros, instrumentos de fraude, dados pessoais comercializados irregularmente, valores monetários, cartões ou créditos utilizados como substitutos indevidos de dinheiro e produtos cuja venda exija controles não disponíveis na Plataforma.",
            "A lista é exemplificativa. A Plataforma poderá impedir produtos que violem a lei, esta Política ou as condições operacionais previamente informadas."
          ]
        },
        {
          "heading": "3 Produtos sujeitos a condições especiais",
          "paragraphs": [
            "As categorias a seguir só podem ser negociadas quando a funcionalidade correspondente estiver habilitada, o estabelecimento estiver devidamente regularizado e todos os controles legais, sanitários, de segurança e de entrega aplicáveis estiverem disponíveis. Sem essas condições, a operação não poderá ser concluída pela Plataforma.",
            "- Bebidas alcoólicas: somente por estabelecimento apto à comercialização, para comprador e destinatário maiores de 18 anos. A entrega depende da confirmação de idade por documento oficial, quando necessária, e deve ser recusada se houver dúvida não resolvida, ausência de confirmação ou destinatário menor de idade. Não se admite deixar a bebida sem entrega a adulto identificado. O cadastro de maioridade, por si só, não substitui a verificação exigível na operação. Não haverá habilitação dessa categoria sem fluxo efetivo de controle de idade.",
            "- Farmácias e produtos de saúde: produtos de higiene, cosméticos e demais itens de comercialização regular podem ser ofertados por estabelecimentos habilitados, respeitadas as exigências sanitárias. Medicamentos, inclusive os isentos de prescrição e produtos sujeitos a receita, não serão negociados pelo ProntoAí até que exista modalidade específica juridicamente validada, compatível com a regulamentação da Anvisa e com os requisitos de dispensação remota. Medicamentos sujeitos a controle especial permanecem vedados nesta Política.",
            "- Alimentos e perecíveis: alimentos preparados, refrigerados, congelados ou de origem animal exigem procedência regular, informações sobre composição e alergênicos quando aplicáveis, validade, condições sanitárias, acondicionamento seguro e conservação adequada ao longo da entrega. Não se admite alimento impróprio ao consumo, vencido ou com cadeia de conservação comprometida.",
            "- Produtos químicos e materiais de construção: tintas, impermeabilizantes, saneantes, produtos de limpeza, baterias e outros materiais devem ser legalmente regularizados quando exigido. Produtos classificados como perigosos, que necessitem de transporte especializado ou habilitação específica, só poderão ser considerados em modalidade expressamente habilitada e legalmente compatível, ressalvadas as proibições do item 2. A entrega convencional não pode ser usada para contornar essas exigências.",
            "- Eletrônicos, móveis e mercadorias volumosas ou frágeis: a comercialização não é proibida apenas pelo tamanho, peso, fragilidade ou preço. A entrega exige veículo, capacidade e embalagem adequados e cumprimento das condições de segurança e de transporte. Produtos com valor superior aos valores recomendados não adquirem cobertura securitária por esse motivo.",
            "Os valores recomendados para mercadorias transportadas pelo ProntoAí são R$ 500,00 em Entregas e R$ 1.000,00 em Fretes. São orientações de segurança e não limites de valor de venda, contratação ou indenização. O valor real deverá ser informado quando solicitado. O ProntoAí não oferece seguro próprio atualmente."
          ]
        },
        {
          "heading": "4 Obrigações do estabelecimento e do cliente",
          "paragraphs": [
            "O estabelecimento deve informar com clareza, antes da confirmação da compra, o produto, as características relevantes, marca ou especificação quando aplicável, quantidade, disponibilidade, preço, despesas de entrega, condições de conservação, restrições, prazo estimado e demais informações legalmente exigidas. Deve obter a aprovação do cliente antes de substituir produto ou alterar condições relevantes.",
            "O estabelecimento responde pela legitimidade da oferta, regularidade e origem do produto, licenças, autorizações, documentos fiscais quando exigíveis, qualidade, validade, preparo, embalagem, instruções de manuseio, garantias legais e atendimento de suas obrigações de fornecedor. Deve suspender ofertas de item irregular ou recolhido e cooperar com o atendimento e as autoridades competentes.",
            "O cliente deve fornecer informações verdadeiras, confirmar a proposta e observar as restrições aplicáveis. Não pode solicitar produto proibido, ocultar seu conteúdo ou induzir o estabelecimento ou transportador a descumprir esta Política."
          ]
        },
        {
          "heading": "5 Entrega e incompatibilidade operacional",
          "paragraphs": [
            "O estabelecimento pode usar entregador próprio ou contratar entrega intermediada pelo ProntoAí, conforme a funcionalidade habilitada. Em ambas as hipóteses, continuam aplicáveis as exigências legais desta Política. Na entrega intermediada, devem ser observadas as políticas de Entregas, Fretes e Transporte e as condições do veículo contratado.",
            "O transportador poderá recusar a coleta diante de risco, item proibido, embalagem inadequada, divergência relevante ou incompatibilidade com o veículo, registrando o motivo pelos canais disponíveis. Após a coleta, deverá preservar a guarda e comunicar o suporte para orientação sobre devolução ou destinação legal e segura, sem abandono ou descarte arbitrário."
          ]
        },
        {
          "heading": "6 Ocorrências e medidas de proteção",
          "paragraphs": [
            "Em caso de oferta irregular, suspeita fundamentada de fraude, risco sanitário, descumprimento ou ordem de autoridade competente, a Plataforma poderá impedir a negociação, cancelar a solicitação quando cabível, remover ofertas, restringir funcionalidades, suspender ou encerrar a conta, conforme gravidade e regras aplicáveis. Medidas urgentes poderão ser adotadas para evitar dano; haverá comunicação e possibilidade de contestação pelo suporte quando cabível.",
            "O atendimento analisará pedidos de restituição e conflitos conforme os Termos Gerais, a Política de Cancelamentos e Reembolsos e a legislação. Não será aplicada taxa de cancelamento ao cliente em razão de irregularidade imputável ao fornecedor ou à Plataforma, nem quando a legislação determinar a restituição integral. A Garantia Operacional de 48 horas do módulo Serviços não substitui as garantias legais dos produtos comercializados."
          ]
        },
        {
          "heading": "7 Responsabilidades e vigência",
          "paragraphs": [
            "O ProntoAí disponibiliza tecnologia de intermediação e não é, por essa razão, fabricante, vendedor ou prestador direto de todos os serviços negociados. Cada participante responde por suas atividades, sem excluir as responsabilidades legalmente atribuídas à Plataforma. Alterações relevantes desta Política serão informadas pelos canais oficiais, observadas as regras legais e contratuais; restrições legais supervenientes serão aplicadas conforme exigido.",
            "Atendimento: pelo aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    },
    {
      "version": "1.0",
      "effectiveDate": "2026-12-17",
      "publishedDate": "2026-12-17",
      "sections": [
        {
          "heading": "1 Finalidade e aplicação",
          "paragraphs": [
            "Esta Política disciplina a solicitação, oferta, negociação, venda e entrega de produtos por meio da modalidade Venda com Entrega do ProntoAí Empresas (Operation B2B). Aplica-se a clientes, empresas e comércios parceiros, seus colaboradores e transportadores, conforme sua participação na operação. Integra os Termos Gerais de Uso e as condições empresariais, sem afastar os direitos assegurados pela legislação.",
            "O cliente descreve o produto desejado e o estabelecimento apresenta a proposta, sem catálogo de produtos na Plataforma. A ausência de catálogo não autoriza a oferta de itens proibidos nem dispensa a informação adequada sobre os itens negociados. Esta Política também se aplica a descrições, propostas, mensagens, imagens e demais recursos disponíveis. O transporte deve cumprir, adicionalmente, a Política de Itens Proibidos e Condições de Transporte."
          ]
        },
        {
          "heading": "2 Produtos não admitidos na Plataforma",
          "paragraphs": [
            "Não é permitida a intermediação comercial das categorias abaixo, inclusive quando a venda de um item específico possa ser autorizada fora da Plataforma por regime próprio:",
            "- Produtos ilícitos ou irregulares: drogas ilícitas, mercadorias roubadas, furtadas, contrabandeadas, falsificadas ou pirateadas; produtos cuja origem lícita não possa ser demonstrada; itens objeto de proibição ou recolhimento oficial.",
            "- Armas e materiais de risco: armas de fogo, munições, explosivos, fogos de artifício, materiais radioativos, substâncias ilícitas ou sujeitas a controle especial incompatível com a operação.",
            "- Tabaco e similares: cigarros, charutos e outros produtos fumígenos; dispositivos eletrônicos para fumar, refis, componentes e acessórios destinados a esses dispositivos.",
            "- Animais e patrimônio protegido: animais vivos, fauna silvestre, espécies protegidas e itens de origem animal ou vegetal cuja circulação seja vedada; patrimônio cultural comercializado irregularmente.",
            "- Outras operações incompatíveis: medicamentos sujeitos a controle especial, documentos ou credenciais de terceiros, instrumentos de fraude, dados pessoais comercializados irregularmente, valores monetários, cartões ou créditos utilizados como substitutos indevidos de dinheiro e produtos cuja venda exija controles não disponíveis na Plataforma.",
            "A lista é exemplificativa. A Plataforma poderá impedir produtos que violem a lei, esta Política ou as condições operacionais previamente informadas."
          ]
        },
        {
          "heading": "3 Produtos sujeitos a condições especiais",
          "paragraphs": [
            "As categorias a seguir só podem ser negociadas quando a funcionalidade correspondente estiver habilitada, o estabelecimento estiver devidamente regularizado e todos os controles legais, sanitários, de segurança e de entrega aplicáveis estiverem disponíveis. Sem essas condições, a operação não poderá ser concluída pela Plataforma.",
            "- Bebidas alcoólicas: somente por estabelecimento apto à comercialização, para comprador e destinatário maiores de 18 anos. A entrega depende da confirmação de idade por documento oficial, quando necessária, e deve ser recusada se houver dúvida não resolvida, ausência de confirmação ou destinatário menor de idade. Não se admite deixar a bebida sem entrega a adulto identificado. O cadastro de maioridade, por si só, não substitui a verificação exigível na operação. Não haverá habilitação dessa categoria sem fluxo efetivo de controle de idade.",
            "- Farmácias e produtos de saúde: produtos de higiene, cosméticos e demais itens de comercialização regular podem ser ofertados por estabelecimentos habilitados, respeitadas as exigências sanitárias. Medicamentos, inclusive os isentos de prescrição e produtos sujeitos a receita, não serão negociados pelo ProntoAí até que exista modalidade específica juridicamente validada, compatível com a regulamentação da Anvisa e com os requisitos de dispensação remota. Medicamentos sujeitos a controle especial permanecem vedados nesta Política.",
            "- Alimentos e perecíveis: alimentos preparados, refrigerados, congelados ou de origem animal exigem procedência regular, informações sobre composição e alergênicos quando aplicáveis, validade, condições sanitárias, acondicionamento seguro e conservação adequada ao longo da entrega. Não se admite alimento impróprio ao consumo, vencido ou com cadeia de conservação comprometida.",
            "- Produtos químicos e materiais de construção: tintas, impermeabilizantes, saneantes, produtos de limpeza, baterias e outros materiais devem ser legalmente regularizados quando exigido. Produtos classificados como perigosos, que necessitem de transporte especializado ou habilitação específica, só poderão ser considerados em modalidade expressamente habilitada e legalmente compatível, ressalvadas as proibições do item 2. A entrega convencional não pode ser usada para contornar essas exigências.",
            "- Eletrônicos, móveis e mercadorias volumosas ou frágeis: a comercialização não é proibida apenas pelo tamanho, peso, fragilidade ou preço. A entrega exige veículo, capacidade e embalagem adequados e cumprimento das condições de segurança e de transporte. Produtos com valor superior aos valores recomendados não adquirem cobertura securitária por esse motivo.",
            "Os valores recomendados para mercadorias transportadas pelo ProntoAí são R$ 500,00 em Entregas e R$ 1.000,00 em Fretes. São orientações de segurança e não limites de valor de venda, contratação ou indenização. O valor real deverá ser informado quando solicitado. O ProntoAí não oferece seguro próprio atualmente."
          ]
        },
        {
          "heading": "4 Obrigações do estabelecimento e do cliente",
          "paragraphs": [
            "O estabelecimento deve informar com clareza, antes da confirmação da compra, o produto, as características relevantes, marca ou especificação quando aplicável, quantidade, disponibilidade, preço, despesas de entrega, condições de conservação, restrições, prazo estimado e demais informações legalmente exigidas. Deve obter a aprovação do cliente antes de substituir produto ou alterar condições relevantes.",
            "O estabelecimento responde pela legitimidade da oferta, regularidade e origem do produto, licenças, autorizações, documentos fiscais quando exigíveis, qualidade, validade, preparo, embalagem, instruções de manuseio, garantias legais e atendimento de suas obrigações de fornecedor. Deve suspender ofertas de item irregular ou recolhido e cooperar com o atendimento e as autoridades competentes.",
            "O cliente deve fornecer informações verdadeiras, confirmar a proposta e observar as restrições aplicáveis. Não pode solicitar produto proibido, ocultar seu conteúdo ou induzir o estabelecimento ou transportador a descumprir esta Política."
          ]
        },
        {
          "heading": "5 Entrega e incompatibilidade operacional",
          "paragraphs": [
            "O estabelecimento pode usar entregador próprio ou contratar entrega intermediada pelo ProntoAí, conforme a funcionalidade habilitada. Em ambas as hipóteses, continuam aplicáveis as exigências legais desta Política. Na entrega intermediada, devem ser observadas as políticas de Entregas, Fretes e Transporte e as condições do veículo contratado.",
            "O transportador poderá recusar a coleta diante de risco, item proibido, embalagem inadequada, divergência relevante ou incompatibilidade com o veículo, registrando o motivo pelos canais disponíveis. Após a coleta, deverá preservar a guarda e comunicar o suporte para orientação sobre devolução ou destinação legal e segura, sem abandono ou descarte arbitrário."
          ]
        },
        {
          "heading": "6 Ocorrências e medidas de proteção",
          "paragraphs": [
            "Em caso de oferta irregular, suspeita fundamentada de fraude, risco sanitário, descumprimento ou ordem de autoridade competente, a Plataforma poderá impedir a negociação, cancelar a solicitação quando cabível, remover ofertas, restringir funcionalidades, suspender ou encerrar a conta, conforme gravidade e regras aplicáveis. Medidas urgentes poderão ser adotadas para evitar dano; haverá comunicação e possibilidade de contestação pelo suporte quando cabível.",
            "O atendimento analisará pedidos de restituição e conflitos conforme os Termos Gerais, a Política de Cancelamentos e Reembolsos e a legislação. Não será aplicada taxa de cancelamento ao cliente em razão de irregularidade imputável ao fornecedor ou à Plataforma, nem quando a legislação determinar a restituição integral. A Garantia Operacional de 48 horas do módulo Serviços não substitui as garantias legais dos produtos comercializados."
          ]
        },
        {
          "heading": "7 Responsabilidades e vigência",
          "paragraphs": [
            "O ProntoAí disponibiliza tecnologia de intermediação e não é, por essa razão, fabricante, vendedor ou prestador direto de todos os serviços negociados. Cada participante responde por suas atividades, sem excluir as responsabilidades legalmente atribuídas à Plataforma. Alterações relevantes desta Política serão informadas pelos canais oficiais, observadas as regras legais e contratuais; restrições legais supervenientes serão aplicadas conforme exigido.",
            "Atendimento: pelo aplicativo ou suporte@prontoaiapp.com.br. Site: www.prontoaiapp.com.br."
          ]
        }
      ]
    }
  ]
};
export const legalRegistry=docs.flatMap(([category,items])=>items.map(([slug,title])=>({slug,title,category})));
export function getVersions(slug:string){return [...(releases[slug]||[])].filter(v=>/^\d{4}-\d{2}-\d{2}$/.test(v.effectiveDate)&&/^\d{4}-\d{2}-\d{2}$/.test(v.publishedDate)).sort((a,b)=>b.effectiveDate.localeCompare(a.effectiveDate)||b.publishedDate.localeCompare(a.publishedDate))}
export function getCurrent(slug:string){const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return getVersions(slug).find(v=>v.effectiveDate<=today&&v.publishedDate<=today)}
export function displayDate(date:string){return date.split('-').reverse().join('/')}
