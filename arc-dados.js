/* =====================================================================
   DADOS DE ANOMALIA / REALIDADE / COMPETÊNCIA
   ---------------------------------------------------------------------
   Este arquivo alimenta os 3 dropdowns da aba "Ficha" e a automação:

   ANOMALIA     → preenche as 3 primeiras Habilidades (aba Habilidades)
   REALIDADE    → preenche Gatilho de Realidade, Alívio de Burnout e o
                  nome do contador de 4 marcas ("contagem")
   COMPETÊNCIA  → preenche Diretriz Primária, os 3 Comportamentos Sancionados e a
                  Requisição Inicial (1ª linha da aba Requisições)

   Os textos abaixo são RESUMOS curtos, escritos para caber na ficha, a
   partir do guia "Atributo ARC" do livro. Eles NÃO substituem as regras:
   em caso de dúvida, vale sempre o livro. Pode editá-los à vontade.

   Como editar: troque os textos entre aspas. Campo vazio ("") = não
   preenche nada. Não apague as vírgulas. Os "id" não devem mudar
   (as fichas salvas guardam o id, não o nome).

   DIREITOS AUTORAIS: Triangle Agency pertence aos seus autores. Mantenha
   aqui apenas resumos próprios e curtos. Se for publicar o repositório,
   confira se está confortável com o que este arquivo contém ou adicione-o
   ao .gitignore.
   ===================================================================== */

window.ARC_DADOS = {

  /* ---------- 9 ANOMALIAS (3 habilidades cada) ----------
     r = respostas: { t: texto, n: código da caixa que a resposta desbloqueia } */
  anomalia: [
    {
      id: "sussurro", nome: "Sussurro",
      habilidades: [
        {
          nome: "Como assim?", qualidade: "Presença",
          gatilho: "Responder a uma frase dita em voz alta com “Como assim?” e contar ao grupo o que o alvo disse de verdade.",
          sucesso: "O alvo acredita que a nova frase é o que ele queria dizer.",
          especial: "6 ou mais 3s: você pode falar em nome do alvo durante a próxima hora.",
          falha: "O alvo não é afetado; por 3 horas você só pode falar com as palavras da frase que queria que ele dissesse.",
          p: "Quando alguém me interrompe, eu dou a ele…",
          r: [{ t: "o benefício da dúvida", n: "T2" }, { t: "minha opinião sincera", n: "P4" }]
        },
        {
          nome: "Na ponta da língua", qualidade: "Empatia",
          gatilho: "Abrir a mente aos pensamentos de alguém próximo e deixar as palavras dele saírem pela sua voz.",
          sucesso: "Você diz exatamente o que o alvo gostaria de dizer agora.",
          especial: "A cada três 3s: faça uma pergunta relevante sobre o alvo; o GM responde e o personagem diz tudo em voz alta.",
          falha: "Você admite algo que não queria que ninguém soubesse.",
          p: "Quando preciso me encaixar em um lugar, eu…",
          r: [{ t: "entro na onda e ajo como se já pertencesse", n: "A11" }, { t: "me infiltro aos poucos, depois de observar com cuidado", n: "B9" }]
        },
        {
          nome: "Silêncio", qualidade: "Sutileza",
          gatilho: "Emitir um som que anula os ruídos que você mesmo produz.",
          sucesso: "Suas ações não fazem som até novo teste ou até você fechar a boca.",
          especial: "Para cada 3 adicional: silencia as ações de mais um alvo.",
          falha: "Seus sons são amplificados muito durante a próxima hora.",
          p: "Fico em silêncio…",
          r: [{ t: "para os outros se manifestarem", n: "S10" }, { t: "para dar peso às minhas próximas palavras", n: "S8" }]
        }
      ]
    },
    {
      id: "catalogo", nome: "Catálogo",
      habilidades: [
        {
          nome: "O que é aquilo ali?", qualidade: "Atenção",
          gatilho: "Apontar para um lugar próximo e perguntar “O que é aquilo ali?”.",
          sucesso: "Surge no local um objeto comum e coerente, só com detalhes que você já conhece.",
          especial: "Para cada 3 adicional: mais um objeto por perto.",
          falha: "O GM descreve um objeto diferente que passa a estar ali, claramente fora de lugar ou inconveniente.",
          p: "Meus amigos nunca me machucariam porque…",
          r: [{ t: "não sabem como", n: "Y1" }, { t: "eu os contratei", n: "I5" }]
        },
        {
          nome: "Você também pode gostar de…", qualidade: "Dinamismo",
          gatilho: "Segurar um objeto pequeno o bastante para ser carregado.",
          sucesso: "O objeto vira uma versão parecida, mas diferente, do original.",
          especial: "A cada três 3s: dê ao objeto uma variante extra e alterne entre elas (só ao manuseá-lo). O efeito é permanente.",
          falha: "O objeto é trocado por algo totalmente diferente e não pode mais ser alterado por esta habilidade.",
          p: "Para mim, o cliente está sempre…",
          r: [{ t: "errado", n: "L2" }, { t: "certo", n: "J1" }]
        },
        {
          nome: "Sua melhor versão", qualidade: "Duplicidade",
          gatilho: "Abrir um recipiente grande o bastante para você caber dentro.",
          sucesso: "Surge uma versão alternativa sua, com uma habilidade útil à situação; ela some do seu mundo em menos de 1 hora.",
          especial: "6 ou mais 3s: você cria mais uma versão alternativa.",
          falha: "A versão alternativa é maligna: tem objetivos opostos e atrapalha seus planos até ser contida.",
          p: "O inimigo do meu inimigo é…",
          r: [{ t: "meu amigo", n: "Y5" }, { t: "eu", n: "P5" }]
        }
      ]
    },
    {
      id: "drenagem", nome: "Drenagem",
      habilidades: [
        {
          nome: "Gostaria de um pouco mais?", qualidade: "Empatia",
          gatilho: "Perguntar “Gostaria de um pouco mais?” a alguém.",
          sucesso: "O alvo fica muito interessado em mais da última coisa que desfrutou (atenção, sorvete…), que vira moeda de troca ou distração. Não cria vício.",
          especial: "Para cada 3 adicional: estende o desejo a mais um alvo próximo.",
          falha: "O alvo passa a sentir aversão definitiva pela última coisa que desfrutou.",
          p: "Posso mostrar o caminho até a fonte…",
          r: [{ t: "mas quem é que bebe água?", n: "Y4" }, { t: "mas vou beber primeiro", n: "C1" }]
        },
        {
          nome: "Pegar emprestado", qualidade: "Duplicidade",
          gatilho: "Escolher uma característica de um alvo mundano (rosto, voz, amor, digitais…) e tomá-la para si.",
          sucesso: "Você fica com a característica por até 1 hora; o alvo fica sem ela.",
          especial: "Para cada 3 adicional, escolha: o alvo mantém uma versão imperfeita / +1 hora / compartilhar com mais um alvo.",
          falha: "O alvo perde a característica para sempre e ninguém fica com ela; ele se lembra do que perdeu.",
          p: "As pessoas me adoram porque…",
          r: [{ t: "se não adorarem, acho quem adore", n: "R9" }, { t: "garanto que estou impecável", n: "S15" }]
        },
        {
          nome: "Receptáculo universal", qualidade: "Persistência",
          gatilho: "Ao sofrer Ferimentos ou se machucar.",
          sucesso: "Transfere o Ferimento a uma pessoa viva próxima ou a uma Anomalia (que não seja quem o feriu).",
          especial: "Para cada 3 adicional: mais um alvo sofre o mesmo dano.",
          falha: "O Ferimento volta triplicado; se sobrar algo após sua morte, ele procura outros alvos.",
          p: "Quando alguém me machuca…",
          r: [{ t: "é uma chance de aprender uma lição", n: "S19" }, { t: "não deveria ter feito isso", n: "B11" }]
        }
      ]
    },
    {
      id: "cronometria", nome: "Cronometria",
      habilidades: [
        {
          nome: "Dá tempo.", qualidade: "Profissionalismo",
          gatilho: "Quando você ou alguém estiver com pressa para concluir uma tarefa: olhar um relógio e dizer “Dá tempo”.",
          sucesso: "Você está certo: com dedicação e sinceridade, a tarefa termina antes do prazo.",
          especial: "Para cada 3 adicional: mais 1 minuto de preparação antes do prazo.",
          falha: "Você está terrivelmente errado e só descobre tarde demais: o prazo estoura de surpresa.",
          p: "Eu sei…",
          r: [{ t: "a magia profunda", n: "W3" }, { t: "kung-fu", n: "C10" }]
        },
        {
          nome: "Sobreposição temporal", qualidade: "Iniciativa",
          gatilho: "Depois de ver o resultado do teste de outra habilidade Anômala (sua ou de um aliado): marcar o tempo.",
          sucesso: "O alvo volta no tempo e usa a mesma habilidade de novo, com o mesmo número de 3s. Pode afetar novos alvos e não gera Caos nem Triscendência.",
          especial: "Para cada 3 adicional: +1 resultado 3 no segundo uso (pode passar de seis).",
          falha: "O teste original conta como falha e a falha se repete (mesmo alvo ou novo, o que for pior), sem gerar Caos.",
          p: "Vou descansar quando…",
          r: [{ t: "eu estiver cansado", n: "P13" }, { t: "eu estiver morto", n: "O7" }]
        },
        {
          nome: "Lembra quando", qualidade: "Empatia",
          gatilho: "Cantar uma melodia para despertar nostalgia em alguém.",
          sucesso: "O passado parece distante e melancólico; o alvo quer falar dele e revela até assuntos secretos.",
          especial: "A cada três 3s: o GM descreve uma lembrança em detalhes perfeitos, mesmo atrás de bloqueios de memória Anômalos.",
          falha: "O alvo se perde nas memórias, fica inútil para informações e gera ao menos uma Ponta Solta.",
          p: "É mais provável que eu pergunte…",
          r: [{ t: "onde eles estão agora?", n: "O6" }, { t: "para onde estão indo?", n: "F3" }]
        }
      ]
    },
    {
      id: "crescimento", nome: "Crescimento",
      habilidades: [
        {
          nome: "Eu te dou cobertura!", qualidade: "Persistência",
          gatilho: "Quando um alvo próximo for atingido por uma força externa: dizer “Eu te dou cobertura!” e estender a pele para protegê-lo.",
          sucesso: "Você cresce em volta do alvo e sofre o ataque no lugar dele (Ferimento, dano ou morte).",
          especial: "A cada três 3s: camadas extras de pele reduzem o Ferimento em 1; a proteção que sobrar vale para o próximo.",
          falha: "Você e o alvo sofrem o Ferimento; seu corpo fica desproporcional até descansar ao menos 1 hora.",
          p: "Eu protejo as pessoas porque…",
          r: [{ t: "quero que saibam quem é mais durão", n: "F5" }, { t: "elas não se protegem sozinhas", n: "L6" }]
        },
        {
          nome: "Membros", qualidade: "Dinamismo",
          gatilho: "Ampliar suas possibilidades físicas com membros extras parecidos com os que já tem.",
          sucesso: "Alcance e controle muito além do comum; você prende qualquer alvo mundano ou Anomalia Menor em um impasse.",
          especial: "Para cada 3 adicional, escolha: desarmar um alvo / enfrentar mais um alvo / deixar um alvo envolvido inconsciente / matar um alvo inconsciente.",
          falha: "Você vira só membros: fica desajeitado e vulnerável a Ferimentos por 1 hora.",
          p: "Quando dou de cara com uma parede, eu…",
          r: [{ t: "viro como a parede", n: "S13" }, { t: "passo por cima dela", n: "G9" }]
        },
        {
          nome: "Olhos", qualidade: "Profissionalismo",
          gatilho: "Abrir mais alguns olhos pelo corpo.",
          sucesso: "Novos olhos com poderes: gaste resultados 3 em tipos de visão que duram 1 hora (térmica/noturna/telescópica, digitais/raios-X, Realidade, plantas e Anomalias, fraquezas, futuro — custos no livro).",
          especial: "",
          falha: "Você vê Uma Visão do Fim: Burnout adicional em todos os testes até o fim da missão.",
          p: "Tive uma Visão do Fim? (só você responde)",
          r: [{ t: "não", n: "G6" }, { t: "sim", n: "R7" }]
        }
      ]
    },
    {
      id: "arma", nome: "Arma",
      habilidades: [
        {
          nome: "Eliminar", qualidade: "Dinamismo",
          gatilho: "Mirar a arma em um objeto ou pessoa mundana.",
          sucesso: "O alvo desaparece sem deixar vestígios.",
          especial: "6 ou mais 3s: qualquer quantidade de alvos que você enxergue desaparece.",
          falha: "O alvo é morto ou destruído, de forma visível e possivelmente aterrorizante.",
          p: "Vou me lembrar de todos eles? (só você responde)",
          r: [{ t: "não", n: "S6" }, { t: "sim", n: "T5" }]
        },
        {
          nome: "Saque rápido", qualidade: "Iniciativa",
          gatilho: "Quando algo tentar feri-lo: disparar a Arma.",
          sucesso: "Você atira primeiro: o agressor sofre um Ferimento antes de atacar e não consegue feri-lo.",
          especial: "Para cada 3 adicional: mais um alvo sofre Ferimento, ou Eliminar um alvo já Ferido por esta habilidade.",
          falha: "A arma engasga: algo ou alguém importante para você sofre dano e o ataque contra você segue.",
          p: "Eu atiro…",
          r: [{ t: "com cuidado", n: "G4" }, { t: "imediatamente", n: "A12" }]
        },
        {
          nome: "Porte ostensivo", qualidade: "Presença",
          gatilho: "Deixar suas opções bem claras diante de alguém, com a ameaça da arma.",
          sucesso: "O alvo se intimida e faz o que você quer, mas o GM escolhe uma consequência: lembrar seu rosto, contatar as autoridades, reagir com medo extremo ou buscar vingança.",
          especial: "Para cada 3 adicional: remove uma consequência possível ou adiciona um alvo.",
          falha: "O alvo não se intimida, fica imune à sua Arma e provavelmente retalia de imediato.",
          p: "Amigos são…",
          r: [{ t: "qualquer um, se eu souber onde procurar", n: "D6" }, { t: "inimigos que ainda não fiz", n: "W11" }]
        }
      ]
    },
    {
      id: "sonho", nome: "Sonho",
      habilidades: [
        {
          nome: "Pesadelo", qualidade: "Presença",
          gatilho: "Projetar-se numa forma maior que a vida na mente de um alvo.",
          sucesso: "Você assume uma forma ilusória (aterrorizante, bela ou comum) e o alvo acredita que é a sua forma verdadeira.",
          especial: "A cada três 3s: o jogador do alvo revela o pior medo, o maior objetivo ou o desejo mais secreto dele antes de você assumir a forma.",
          falha: "Sua identidade real fica gravada na mente do alvo: ele sonha e pensa em você (talvez nada aconteça hoje).",
          p: "Costumo imaginar…",
          r: [{ t: "o melhor cenário possível", n: "D1" }, { t: "o pior resultado possível", n: "R13" }]
        },
        {
          nome: "Hora da soneca", qualidade: "Sutileza",
          gatilho: "Soprar uma pitada de areia em um alvo.",
          sucesso: "O alvo adormece de repente, com sonhos agradáveis, por alguns minutos; ao acordar acha que cochilou sozinho.",
          especial: "Para cada 3 adicional, escolha: mais um alvo / +1 hora de efeito.",
          falha: "Outro alvo (aliado ou você) adormece; a areia se agita e o alvo original percebe o que você fez.",
          p: "Meus sonhos favoritos…",
          r: [{ t: "são recorrentes", n: "D8" }, { t: "são totalmente inesperados", n: "S1" }]
        },
        {
          nome: "Visita local", qualidade: "Atenção",
          gatilho: "Entrar em uma pintura, foto, vídeo, romance ou outra obra de arte.",
          sucesso: "Você e os aliados próximos que escolher entram no mundo retratado e podem manipular objetos, conversar e ver ângulos fora do quadro.",
          especial: "A cada três 3s, escolha: você e os aliados mudam de aparência para combinar com o estilo da obra. Ao sair, a obra volta ao normal.",
          falha: "Você esquece como apagar seus rastros: personagens oportunistas da obra podem segui-lo e entrar na Realidade.",
          p: "Ao terminar uma história, muitas vezes gostaria de…",
          r: [{ t: "passar mais tempo com os personagens", n: "P8" }, { t: "compartilhar a lição com quem precise dela", n: "M4" }]
        }
      ]
    },
    {
      id: "emaranhado", nome: "Emaranhado",
      habilidades: [
        {
          nome: "Conheço um atalho!", qualidade: "Iniciativa",
          gatilho: "Com pressa para chegar a um lugar: dizer “Conheço um atalho!” e descrever um caminho mais curto.",
          sucesso: "O caminho indicado está certo, por mais impossível que pareça; o atalho some depois de usado.",
          especial: "Para cada 3 adicional: mais uma pessoa pode usar o atalho antes que ele desapareça.",
          falha: "O atalho leva a um lugar muito inconveniente, de forma persistente e visível dos dois lados.",
          p: "O mundo é…",
          r: [{ t: "como eu o vejo", n: "F9" }, { t: "como eu o crio", n: "S16" }]
        },
        {
          nome: "Continue andando…", qualidade: "Persistência",
          gatilho: "Ao dar indicações, fugir de um perseguidor ou saber para onde alguém vai: dar um nó e prender o alvo num labirinto ou corredor sem fim.",
          sucesso: "O alvo fica preso num caminho complexo e repetitivo até você fazer outro teste.",
          especial: "Para cada 3 adicional: prende mais um alvo ou prolonga o labirinto por testes adicionais.",
          falha: "Você o acelera até o destino: o alvo chega aonde queria, imediatamente.",
          p: "Eu passo tempo com pessoas…",
          r: [{ t: "que quero compreender", n: "A5" }, { t: "que já são como eu", n: "M9" }]
        },
        {
          nome: "Cair para cima", qualidade: "Profissionalismo",
          gatilho: "Ajustar o equilíbrio do corpo.",
          sucesso: "A gravidade muda até 90 graus na direção escolhida (só no cômodo, ou num raio de cerca de 30 m ao ar livre) até você fazer outro teste.",
          especial: "Para cada 3 adicional, escolha: um alvo fica imune à mudança / alcance infinito para um alvo / gravidade de um alvo rotacionada além de 90 graus.",
          falha: "Você se desancora da gravidade: age como em gravidade zero por pelo menos 1 hora; quem vir vira Ponta Solta.",
          p: "Quando estou em crise, eu…",
          r: [{ t: "fujo", n: "P6" }, { t: "luto", n: "S18" }]
        }
      ]
    },
    {
      id: "ausencia", nome: "Ausência",
      habilidades: [
        {
          nome: "Errou!", qualidade: "Duplicidade",
          gatilho: "Quando algo puder atingi-lo ou machucá-lo: dizer “Errou!”.",
          sucesso: "Você estava, o tempo todo, em outro lugar por perto (atrás ou em cima do que tentava tocá-lo).",
          especial: "Para cada 3 adicional: outro alvo próximo e voluntário vai junto para o novo local.",
          falha: "O ataque se desloca: fere outra pessoa, causa Ferimento extra ou vai parar num lugar muito inconveniente.",
          p: "Em uma discussão, eu venço…",
          r: [{ t: "apontando falhas de lógica", n: "I2" }, { t: "nunca recuando", n: "M10" }]
        },
        {
          nome: "Negativos", qualidade: "Atenção",
          gatilho: "Examinar o lugar onde algo já esteve.",
          sucesso: "Você vê a história perdida do local (o que dizia um bilhete removido, o que foi roubado e como).",
          especial: "A cada três 3s: declare uma frase sobre o que se perdeu e ela se torna verdadeira.",
          falha: "Perda demais: a história do local o sobrecarrega, você sofre um Ferimento e Pontas Soltas pela reação visível.",
          p: "Para preencher um espaço vazio, costumo…",
          r: [{ t: "puxar conversa", n: "W5" }, { t: "ocupar ainda mais espaço", n: "C6" }]
        },
        {
          nome: "Sem limites", qualidade: "Sutileza",
          gatilho: "Com algo no caminho: relaxar o corpo.",
          sucesso: "Você fica intangível por 1 hora e atravessa paredes, correntes e outros obstáculos.",
          especial: "A cada três 3s, escolha: invisível / inaudível / esquecível para um observador / levar uma pessoa junto ao atravessar.",
          falha: "Você perde o controle da forma: até o fim da missão ou a morte, não sente nem interage com objetos físicos, mas ainda sofre Ferimentos.",
          p: "Eu preferiria ser…",
          r: [{ t: "a distração", n: "U3" }, { t: "o infiltrado", n: "O3" }]
        }
      ]
    }
  ],

  /* ---------- 9 REALIDADES ----------
     contagem = nome do medidor de 4 caixas da Realidade */
  realidade: [
    {
      id: "cuidador", nome: "Cuidador", contagem: "Independência",
      gatilho: "O GM faz seu Dependente exigir atenção. Se ignorado, o Relacionamento com menor camaradagem com ele perde 1 Conexão. Se você o obrigar a se virar sozinho, machucá-lo ou entregá-lo a outra pessoa, marque uma caixa de Independência. Medidor cheio: o vínculo termina e você troca de Realidade.",
      alivio: "Ao fazer algo para entreter seu Dependente, ignore todo o Burnout."
    },
    {
      id: "sobrecarregado", nome: "Sobrecarregado", contagem: "Algo Precisa Ceder",
      gatilho: "O GM faz um Relacionamento ligar a qualquer momento para o celular da sua Vocação. Se ignorar, ele perde 1 Conexão. Ao deixar de cumprir os deveres da Vocação ou perder o telefone, marque uma caixa de Algo Precisa Ceder. Medidor cheio: a Vocação acaba e você troca de Realidade.",
      alivio: "Ao fazer algo que conte como trabalho ou prática da sua Vocação, ignore todo o Burnout."
    },
    {
      id: "perseguido", nome: "Perseguido", contagem: "Pego",
      gatilho: "O GM destaca alguém que o reconhece e vai informar seu paradeiro a quem o procura. Se você não despistá-los, o Relacionamento que menos sabe sobre você perde 1 Conexão. Ao revelar sua nova identidade ou localização a quem poderia reconhecê-lo, marque uma caixa de Pego. Medidor cheio: seu passado o alcança e você troca de Realidade.",
      alivio: "Ao fazer algo para apagar seus rastros, ignore todo o Burnout."
    },
    {
      id: "estrela", nome: "Estrela", contagem: "Estrela Caída",
      gatilho: "O GM faz alguém reconhecê-lo e ficar desesperado por atenção. Se ignorar, o Relacionamento que mais sofreria sem sua fama perde 1 Conexão. Ao prejudicar sua reputação, marque uma caixa de Estrela Caída. Medidor cheio (ou desistir dos objetivos): o estrelato acaba e você troca de Realidade.",
      alivio: "Ao fazer algo que afirme sua superioridade ou prove seu valor, ignore todo o Burnout."
    },
    {
      id: "endividado", nome: "Endividado", contagem: "De Volta à Estaca Zero",
      gatilho: "O GM faz algo que você precisa pagar custar mais do que pode. Se não evitar o pagamento, peça dinheiro a um Relacionamento à sua escolha, que perde 1 Conexão. Ao faturar uma boa quantia, as dívidas a levam e você marca uma caixa de De Volta à Estaca Zero. Com o medidor cheio, ou ao se livrar de vez das responsabilidades, você troca de Realidade.",
      alivio: "Ao fazer algo que renda um bom negócio, ignore todo o Burnout."
    },
    {
      id: "recem-nascido", nome: "Recém-Nascido", contagem: "Autoconstrução",
      gatilho: "O GM faz você esquecer (ou nunca ter sabido) como realizar uma tarefa cotidiana; você precisa de ajuda ou alternativa. Sem isso, o constrangimento o força a recuar e o Relacionamento cuja opinião mais valoriza perde 1 Conexão. Ao mudar algo em si para se adaptar ao mundo, marque uma caixa de Autoconstrução. Medidor cheio, ou deixar de se sentir um estranho no mundo: você troca de Realidade.",
      alivio: "Ao fazer algo que torne o mundo mais parecido com você, ignore todo o Burnout."
    },
    {
      id: "romantico", nome: "Romântico", contagem: "Acomodado",
      gatilho: "O GM faz você sentir uma “vibração” de oportunidade (real ou imaginária). Se não se arriscar, o Relacionamento com quem você está mais perto de algo real perde 1 Conexão. Sempre que um relacionamento existente atrapalhar o início de um novo, marque uma caixa de Acomodado. Medidor cheio: você sabe o que procura (talvez já tenha achado) e troca de Realidade.",
      alivio: "Ao fazer algo que o ajude a parecer mais atraente ou simpático, ignore todo o Burnout."
    },
    {
      id: "mandachuva", nome: "Mandachuva", contagem: "Destituído",
      gatilho: "O GM faz um membro da sua organização lhe trazer um pedido a qualquer momento. Se ignorar ou evitar, causa má impressão e o Relacionamento escolhido pelo jogador do seu sucessor perde 1 Conexão. Ao infringir as regras da organização ou envergonhar os membros, marque uma caixa de Destituído. Medidor cheio, ou renúncia ao cargo: o sucessor assume e você troca de Realidade.",
      alivio: "Ao fazer algo que aumente a influência da sua organização, ignore todo o Burnout."
    },
    {
      id: "criatura", nome: "Criatura", contagem: "Revelado",
      gatilho: "O GM faz um impulso do seu verdadeiro eu vir à tona. Se resistir, o esforço atrapalha sua comunicação e o Relacionamento que mais acredita no seu disfarce perde 1 Conexão. Ao ter a verdade confessada ou revelada a alguém, marque uma caixa de Revelado. Medidor cheio, ou exposição pública irreversível: o disfarce falha e você troca de Realidade (se puder continuar trabalhando).",
      alivio: "Ao fazer algo que o faça parecer menos interessante, ignore todo o Burnout."
    }
  ],

  /* ---------- 9 COMPETÊNCIAS ----------
     diretriz = condição que gera 1 Demérito (a ficha já diz "recebe 1 Demérito se:")
     requisicao = Requisição Inicial: vai para a primeira linha da aba Requisições */
  competencia: [
    {
      id: "rp", nome: "RP (Relações Públicas)",
      requisicao: { nome: "Da Prensa à Imprensa", efeito: "Prensa tipográfica antiga numa sala de recreação da sede. Uma vez por missão: imprima uma história e ela é publicada na hora em todos os principais veículos locais. Fora do escritório, envie a matéria a colegas do departamento para passarem pela prensa." },
      diretriz: "Mentir. (Seja totalmente transparente.)",
      comportamentos: ["Criar uma distração", "Dar uma ótima desculpa", "Garantir que ninguém volte a falar do assunto"]
    },
    {
      id: "pd", nome: "P&D (Pesquisa e Desenvolvimento)",
      requisicao: { nome: "Patinho de Borracha", efeito: "Uma vez por missão, descreva um desfecho ao patinho: o GM informa os 3 passos para alcançá-lo e qualquer desfecho se torna possível, por mais improvável. Perguntar sobre Anomalias o derrete numa gosma inútil." },
      diretriz: "Fazer a mesma coisa duas vezes. (Abaixo o velho.)",
      comportamentos: ["Descobrir o que alguém realmente precisa", "Reinventar a roda", "Mudar a vida de alguém de vez"]
    },
    {
      id: "barista", nome: "Barista",
      requisicao: { nome: "Copo de Shot Triplo", efeito: "Uma vez por missão, ao tirar um espresso nesse copo em qualquer máquina, a dose despejada na boca de um cadáver o revive por 10 minutos. O corpo ressuscitado não aguenta nenhum Ferimento." },
      diretriz: "Dizer corretamente o nome de alguém. (Mantenha o clima animado.)",
      comportamentos: ["Fazer alguém se sentir bem-vindo", "Exibir conhecimento especializado", "Animar o ambiente"]
    },
    {
      id: "ceo", nome: "CEO",
      requisicao: { nome: "Conta de Despesas", efeito: "Uma vez por missão, registre no livro-razão que a Agência comprou um item específico: ele vira propriedade da Agência e você o usa nesta missão; depois, a Agência decide o destino dele." },
      diretriz: "Acatar uma ordem. (Mantenha a hierarquia.)",
      comportamentos: ["Fazer alguém fazer o que você quer", "Aproveitar uma das melhores coisas da vida", "Fazer um sacrifício necessário"]
    },
    {
      id: "estagiario", nome: "Estagiário",
      requisicao: { nome: "Crachá Herdado", efeito: "Pacote infinito de crachás em branco. Uma vez por missão, escreva no crachá o nome de alguém que conheceu hoje e use-o: todos, exceto outros Agentes, o tratam como essa pessoa enquanto você mantiver o crachá." },
      diretriz: "Recusar uma solicitação. (Eles não pediriam se não fosse importante.)",
      comportamentos: ["Falhar com confiança", "Passar vergonha pelo bem dos outros", "Fazer algo parar bruscamente"]
    },
    {
      id: "coveiro", nome: "Coveiro",
      requisicao: { nome: "O Caixão de Drácula", efeito: "Uma vez por missão, exume o caixão e coloque nele algo que caiba. Ao devolvê-lo à terra, o que estava dentro nunca existiu: as lembranças somem e seus efeitos no mundo são atribuídos a outras fontes." },
      diretriz: "Tocar em algo vivo. (Não suje mãos inocentes.)",
      comportamentos: ["Desenterrar podres alheios", "Limpar uma bagunça", "Enterrar um problema"]
    },
    {
      id: "recepcao", nome: "Recepção",
      requisicao: { nome: "Circuito Moebius de TV", efeito: "Uma vez por missão, use um dispositivo conectado à internet para ver uma das TVs da sala infinita: até 30 minutos de filmagem de qualquer momento de um local que você visitou hoje." },
      diretriz: "Escolha uma: sentar-se, ou deixar uma pergunta sem resposta. (Permaneça sempre vigilante.)",
      comportamentos: ["Interrogar alguém", "Confiscar bens", "Fechar uma porta para sempre"]
    },
    {
      id: "atendimento", nome: "Atendimento",
      requisicao: { nome: "Músicas de Espera, Vol. 1", efeito: "Uma vez por missão, aperte play: você e os aliados próximos vão para uma sala de espera totalmente segura por até 1 hora. Ao voltar, todos se posicionam onde quiserem no recinto de antes, e nenhum tempo passou ao redor." },
      diretriz: "Dar uma má notícia. (Nunca diga “infelizmente”.)",
      comportamentos: ["Ajudar alguém a desabafar", "Assumir a culpa por algo que não fez", "Levar alguém a um destino inesperado"]
    },
    {
      id: "palhaco", nome: "Palhaço",
      requisicao: { nome: "O Chapéu do Bobo", efeito: "Uma vez por missão, use o chapéu: por 1 minuto tudo o que você fizer provoca risos e alegria, seja qual for a ação. Depois, os mundanos se lembram com carinho de tudo; isso não protege de quem presenciar as consequências." },
      diretriz: "Falar sobre sentimentos. (Faça com que continuem rindo.)",
      comportamentos: ["Animar a festa", "Revelar uma verdade embaraçosa", "Exigir um sorriso"]
    }
  ]
};