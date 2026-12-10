---
title: "Vibe-Coding Center"
created: "2026-11-13T08:43:40-05:00"
type: resource
summary: "Um guia de campo para educadores sobre como construir um site educacional estático com um assistente de programação de IA: quatro arquivos de instrução em Markdown para design, segurança, privacidade dos estudantes e reparo, além de uma biblioteca de habilidades prontas para agentes e um pacote para download."
url: https://mguhlin.github.io/vcc/
source_code: https://github.com/mguhlin/vcc
author: "Miguel Guhlin"
resource_type: [agent skill, ebook or guide, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-24"
foundations: [ai-literacy, learning-design, design-thinking]
technology: [generative-ai, open-source, vibe-coding]
ethics: [accessibility, privacy]
audience: [instructors, instructional designers, faculty developers]
level: [k 12, higher ed]
connected_resources: [vibes-diy, fpds-apps-and-resources]
translation_of: resources/vibe-coding-center
source_updated: "2026-11-24T09:45:00-05:00"
translation_note: "Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [vibe-coding, ai-literacy, accessibility, learning-design, design-thinking, generative-ai, privacy]
updated: "2026-12-09T22:45:00-05:00"

---


*Esta é uma tradução automática da página em inglês; ainda não foi revisada por uma pessoa falante nativa.*

**O Vibe-Coding Center** é o guia de campo gratuito de Miguel Guhlin para um [[teacher-role|professor]] que quer [[vibe-coding|criar por vibe coding]] um pequeno site educacional estático com um assistente de programação de IA — um ticket de saída, um questionário, um portfólio de turma — sem publicar junto uma chave de API exposta ou dados de estudantes.

## O que você pode fazer com ele

Quatro arquivos de instrução carregam a orientação: `WEB_DESIGN.md`, `EDU_COMPLIANCE.md`, `securevcc.md` e um quarto guia mais recente, Vibe-Code Rescue, para estabilizar um projeto que não para de quebrar. Baixe-os para a raiz de um projeto junto com um `PROJECT_BRIEF.md` preenchido, registrando o que você está construindo e a quem serve, e então peça ao assistente que leia e aplique os quatro; o guia é explícito que presença não é ativação, então os arquivos precisam ser nomeados no pedido. Guias legíveis explicam cada um deles, incluindo um percurso “Quatro verificações antes de compartilhar”: coletar menos dados de estudantes, inspecionar uma chave de API exposta, ajustar o desenho de uma ferramenta à sua tarefa de aprendizagem, e reproduzir e consertar um bug antes de confiar na correção.

Ao lado dos guias está uma biblioteca de 25 habilidades reutilizáveis que cobrem fluxos de aprendizagem, escrita, evidência e desenvolvimento de aplicativos, cada uma fornecida em Markdown com um prompt de configuração e um prompt de uso, além de esboços conceituais e ilustrações principais que sugerem, em vez de entregar, aplicativos prontos. Cada habilidade também pode ser criada dentro de um projeto como uma habilidade de agente. O pacote completo contém os quatro guias em destaque, 29 arquivos de habilidade prontos para agentes contando os próprios guias, os arquivos de referência e de proveniência do SecureVCC, exemplos de ponteiros para AGENTS.md e CLAUDE.md, a arte principal e os dois explicadores visuais, e o código-fonte do site com os scripts de revisão de recursos e de reconstrução. Um manifesto SHA-256 acompanha o download, e a leitura não exige conta.

A página companheira de [exemplos do EduSynth Hub](https://mguhlin.github.io/funquiz/examples.html) mostra os resultados como ferramentas estáticas em funcionamento, e não como capturas de tela: um gerador de ticket de saída que escreve uma pergunta em um nível escolhido da Taxonomia SOLO, um portfólio de estudante que é um único arquivo HTML no GitHub Pages, e uma biblioteca pesquisável de recursos de desenvolvimento profissional, tudo rodando no lado do cliente sem login no LMS.

## Para quem é

Professores e [[learning-design|designers instrucionais]] na [[k-12|educação básica]] e no [[higher-ed|ensino superior]] que conseguem descrever a ferramenta que querem e estão dispostos a verificar o que o assistente produziu. Também serve a um departamento que quer uma lista de verificação compartilhada antes de alguém publicar uma ferramenta voltada a estudantes, e a instrutores que ensinam [[ai-literacy|letramento em IA]] construindo em vez de criticando.

## Observações e ressalvas

O centro é orientação, não um produto de conformidade: o guia de educação separa as salvaguardas de engenharia da revisão jurídica e da autorização da escola, de modo que uma revisão de engenharia não substitui nenhuma das duas. O guia de segurança pede evidência de código-fonte e testes sintéticos seguros, em vez de tratar um botão oculto, um login funcionando ou um relatório de scanner limpo como prova de que informações privadas estão protegidas. Reconstruir as páginas HTML publicadas exige Python e a dependência listada em `requirements.txt`, que é uma dependência de build e não de quem visita. O repositório é licenciado sob MIT, enquanto as artes de terceiros e os projetos vinculados mantêm seus próprios termos, documentados em `CREDITS.md`; o site credita o refinamento de design ao unslop, de Damir Sokolovsky, sob CC BY 4.0.
