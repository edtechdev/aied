---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Uma sala de aula de laboratório remoto, de código aberto e baseada no navegador: os estudantes entram por um link, compartilham equipamento real em uma estação e trabalham juntos em salas, com um servidor de desenvolvimento local que permite a um agente de IA construir o laboratório e a um agente tutor responder aos estudantes durante a aula."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

**edrys-Lite** é uma sala de aula de laboratório remoto que funciona inteiramente no navegador. Um [[teacher-role|professor]] escreve uma aula como um arquivo `lab.yml` que nomeia suas salas, estações e módulos; os estudantes abrem um link, e quem ocupa a estação compartilha equipamento real —um Arduino, um robô, um instrumento serial— com todos na sala por uma conexão ponto a ponto. Não há nada para instalar em um servidor, nem banco de dados, nem conta: a identidade é um par de chaves gerado no navegador, e o estado da aula é sincronizado com um CRDT para que dois estudantes que editam o mesmo código não se sobrescrevam.

Onde WebRTC é bloqueado por uma rede, a aula pode recorrer a um relay WebSocket, que é a única peça de infraestrutura que uma instituição pode precisar operar por conta própria.

## O que você pode fazer com ele

Uma **estação** é uma aba do navegador ligada a hardware. Uma **sala** agrupa estudantes e pode ser movida, dividida em subgrupos ou bloqueada para que só o professor mova as pessoas entre elas. Um **módulo** é um painel —um editor, um terminal, um plotador serial, uma superfície de vídeo, um questionário— e os módulos conversam entre si por uma pequena API em tempo real, de modo que as medições de uma estação podem aparecer no gráfico de um estudante e o código de um estudante pode rodar na placa da estação. O projeto traz uma biblioteca de módulos e modelos de laboratório: sistemas embarcados para um curso da TU Bergakademie Freiberg, robótica ROS2, um modelo inicial web-serial e um modelo para Arduino Alvik.

Isso o torna um [[virtual-labs|laboratório remoto]] para as turmas que de fato têm hardware, mas não o suficiente, em vez de um [[simulation|simulador]]. O aparato continua real; o que passa para o online é a bancada, a fila e a sala.

### Os dois agentes

O projeto acrescentou uma camada de IA no fim de 2026, e os dois agentes são deliberadamente assimétricos.

**Um agente docente** roda no servidor de desenvolvimento local (`edrys-dev`) e é o seu próprio agente de programação —Claude Code ou Copilot— conectado por MCP. Ele edita `lab.yml` e seus módulos a partir de um painel de chat encaixado ao lado da aula ao vivo, e consegue ler a aula em execução: salas, usuários, qual módulo enviou qual mensagem e os erros do seu próprio código. Um botão «Executar» ligado a ninguém se torna visível como uma mensagem que nunca chegou, em vez de um palpite a partir da configuração.

**Um [[pedagogical-agent|agente tutor]]** é oferecido aos estudantes com um botão na barra da aula. Ele responde perguntas sobre o laboratório no idioma do estudante, dando dicas em vez de soluções, e lê o `lab.yml` atual e o que os módulos na sala daquele estudante compartilham. Um `tutor.md` ao lado do arquivo do laboratório o orienta —«a tarefa 2 é sobre os valores de atraso, não dê os números»— e os estudantes nunca recebem esse arquivo.

Cada pergunta inicia um processo separado sem ferramentas, sem servidores MCP e sem nenhuma das suas configurações, numa pasta vazia, de modo que um estudante não consegue alcançar seus arquivos nem seu shell pelo tutor. Para agentes sem um único interruptor de «sem ferramentas», o servidor desativa cada ferramenta e descarta qualquer resposta que tenha usado uma delas mesmo assim. Há limites de taxa por estudante e por hora, e também por turma, o chat é criptografado entre o navegador e a aba do professor, e os estudantes são informados de que uma IA responde e de que o professor pode ler a conversa.

## Para quem é

Cursos que já têm aparato e não conseguem sentar todo mundo diante dele: sistemas embarcados, robótica, controle e instrumentação, e a versão escolar do mesmo problema, em que um único Arduino atende uma turma. É também para desenvolvedores que querem construir módulos de laboratório em vez de uma plataforma: os módulos são componentes web comuns, e o arquivo da aula é um curto documento YAML.

## Observações e ressalvas

O software é gratuito sob a Mozilla Public License 2.0. **Os agentes não são gratuitos no mesmo sentido**: cada pergunta gasta crédito na conta em que o agente estiver conectado, e responder a uma turma num plano pessoal do Claude ou do [[generative-ai|ChatGPT]] pode violar os termos do plano, então uma turma quer uma chave de API. O tutor precisa de Node.js 20 ou mais recente e de um agente de programação local, o que significa que a máquina do professor faz parte da sala de aula —a aba precisa ficar aberta enquanto os estudantes trabalham.

Os limites são honestos. O tutor não vê a tela nem o terminal do estudante, então pede que ele cole a saída. `tutor.md` não é um cofre de segredos, porque um estudante determinado pode convencer o tutor a repeti-lo. Os dois agentes erram, e o projeto diz isso: teste o laboratório como estudante em um segundo navegador primeiro, leia qualquer código que um agente escreveu antes de ele rodar em uma estação e acompanhe as perguntas nas primeiras sessões.

A plataforma é descrita em um capítulo de congresso: Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Esse capítulo não é de acesso aberto, então tudo acima vem da documentação, dos repositórios e do blog do próprio projeto; o resumo descreve a mesma arquitetura —WebRTC para o transporte, Yjs para o estado distribuído, o desenho sem servidor defendido como escalabilidade e resiliência, e o compartilhamento de módulos como REA.

## Por que ele se encaixa ao lado dos laboratórios virtuais e remotos

É uma implementação concreta do arranjo que a literatura descreve repetidamente e raramente constrói: aparato real, acesso remoto, vários estudantes em uma mesma bancada e nenhum servidor para manter. Também carrega a [[pedagogy|pedagogia]] do mesmo modo que uma bancada de laboratório —o trabalho de design está no arquivo da aula e nas tarefas, não na plataforma—, que é a lacuna que a [[meta-analysis-systematic-review|revisão de escopo]] sobre laboratórios remotos aponta. E coloca a assistência de [[llm|LLM]] onde essa literatura é mais escassa, dentro da sessão de laboratório em vez de ao lado dela, com uma separação explícita entre o agente que constrói e o agente que ajuda.
