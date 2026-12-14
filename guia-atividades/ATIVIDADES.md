# WePurple Lab — Guia de atividades

[Voltar à apresentação](../README.md)

Este guia orienta estudantes e visitantes na execução das situações-problema da UC4. Não contém gabaritos, configurações finais, opções corretas ou pareceres preenchidos.

## Antes de começar

Entre com seu nome completo. Atualizar a mesma aba mantém sua sessão. Ao terminar, clique em **Sair** no menu lateral. Seus dados continuam salvos para a próxima entrada com o mesmo nome neste navegador.

Em **Chamados**, a guia **Chamados abertos** inclui os casos em andamento e os validados que ainda aguardam encerramento. A guia **Chamados encerrados** reúne as atividades concluídas. Cada guia exibe sua quantidade.

A barra do chamado mostra cinco etapas de 20% cada. O simulador confere triagem, diagnóstico, validação, preenchimento dos três registros obrigatórios e encerramento. A barra indica o próximo passo e pode recuar após alterações. A pontuação em XP segue os critérios de avaliação próprios.

As pistas e os avisos aparecem em janelas. Use **Entendi**, o botão de fechar ou **Esc** para voltar. A primeira pista exige uma tentativa de validação.

O tempo de resolução soma os períodos em que o chamado está aberto na aba visível até o encerramento. A contagem pausa nas demais telas e ao ocultar a aba, inclusive durante a consulta ao inventário. Se uma alteração reabrir o caso, a contagem continua. Reiniciar a missão zera seu tempo. A duração não afeta XP nem o SLA fictício.

Explore a topologia e o inventário: identifique estações, setores, equipamentos, portas físicas, serviços e VLANs. Consulte a configuração planejada ao investigar cada missão. Diferencie portas físicas de portas lógicas de serviço.

### Triagem e SLA

Avalie cada eixo separadamente com base no relato. Impacto **Individual** corresponde a um afetado; **Alto**, a dois ou mais. Urgência **Alta** indica ausência de alternativa; **Normal**, disponibilidade de alternativa. Considere também as condições de interrupção descritas no chamado.

| Critérios altos | Prioridade | SLA fictício |
| --- | --- | --- |
| Dois | P1 — alta | 2 h (09h–11h) |
| Um | P2 — média | 4 h (09h–13h) |
| Nenhum | P3 — baixa | 8 h (09h–17h) |

O relógio real não entra no cálculo. Justifique os dois eixos sem copiar a classificação de outros chamados.

### Fluxo obrigatório para todas as atividades

1. Abra **Chamados** e selecione o código indicado.
2. Leia o relato, classifique impacto e urgência e confirme a triagem.
3. Consulte o inventário, registre os sintomas e formule uma hipótese e uma explicação alternativa.
4. Investigue com os controles da missão e anote os resultados antes de mudar qualquer configuração.
5. Justifique a intervenção ou proposta defensiva. Altere uma condição por vez quando aplicável.
6. Repita testes ou compare evidências; utilize o botão de validação da missão.
7. Registre análise e hipótese, evidências observadas e conclusão. Encerre quando os requisitos forem satisfeitos.
8. Ao encerrar, clique em **Baixar relatório PDF** na janela de conclusão. Se escolher **Agora não** ou fechar a janela, o botão continua disponível na missão e em **Parecer técnico**. O PDF inclui nome, chamado, pontuação, tempo de resolução, validação e os campos preenchidos. Para incluir mais detalhes, complete o parecer e baixe novamente.
9. Abra **Completar parecer**, revise os sete campos e clique em **Baixar parecer .md**.

Se a validação falhar, interprete o feedback e retome a investigação. Se houver divergência entre evidências e feedback, registre-a e procure orientação docente; não escolha respostas apenas para acumular XP.

### Terminal simulado

Nas três primeiras missões, use o campo **WP >** e **Enviar**, uma linha por vez. Consulte `help` para descobrir os alvos cadastrados.

| Comando | Finalidade |
| --- | --- |
| `help` | Consultar comandos e alvos disponíveis. |
| `ipconfig` | Inspecionar configuração local. |
| `ping` | Verificar resposta ICMP de um alvo permitido. |
| `nslookup` | Consultar resolução de nome. |
| `tracert` | Examinar saltos da rota simulada. |

Execute os testes de configuração, resolução de nome e conectividade numérica antes de escolher uma intervenção. Use os alvos da ajuda e do inventário; não utilize o terminal real.

## Ordem recomendada

A sequência segue os códigos decrescentes e termina com homologação. É uma trilha sugerida, não uma dependência técnica: os cenários são independentes. Os tempos são estimativas de investigação, não limites de prova.

| Ordem | Situação-problema | Módulo, nível e tempo |
| --- | --- | --- |
| 01 | [WP-1048 — Servidor sem resposta](#atividade-01) | Terminal |
| 02 | [WP-1047 — Portal não abre pelo nome](#atividade-02) | Terminal |
| 03 | [WP-1046 — Estação sem acesso externo à VLAN](#atividade-03) | Terminal |
| 04 | [WP-1045 — Conexão instável após troca de PC](#atividade-04) | IP, DNS e DHCP |
| 05 | [WP-1044 — Estação no segmento errado](#atividade-05) | Switch e VLAN |
| 06 | [WP-1043 — Falhas no cabeamento](#atividade-06) | Cabeamento |
| 07 | [WP-1042 — Lentidão no horário de pico](#atividade-07) | Monitoramento |
| 08 | [WP-1041 — Demora na primeira consulta](#atividade-08) | Análise de tráfego 
| 09 | [WP-1040 — Portal bloqueado após mudança](#atividade-09) | Firewall |
| 10 | [WP-1039 — Alerta de acesso incomum](#atividade-10) | Incidentes |
| 11 | [WP-1038 — Homologação da rede local](#atividade-11) | Homologação |

Tempo estimado total das missões: 225 minutos, sem contar contextualização, pausas e discussão coletiva. Distribua a trilha em mais de um encontro se necessário.

<a id="atividade-01"></a>

## 01. WP-1048 — Servidor sem resposta

**Terminal** 

**Situação-problema:** O Financeiro inteiro está sem acesso ao portal interno. O fechamento está parado. FIN-01 • Portal indisponível desde 08h10. O painel do servidor indica energia e conexão física presentes.

**Proposta:** Compare IP e nome, identifique a falha e recupere o acesso ao portal.

**Conhecimentos prévios:** Distinguir alimentação elétrica, conexão física e endereço IP.

### Como trabalhar

1. Consulte o painel do servidor e o inventário; registre o que é conhecido sobre energia e enlace físico.
2. Execute os testes de configuração, alcance do gateway, alcance do servidor por IP e resolução de nome.
3. Compare os saltos da rota e o estado apresentado pelos controles do cenário.
4. Escolha uma intervenção fundamentada, repita os testes de IP e nome e use **Validar missão**.

### Perguntas para reflexão

- O que o painel já permite afirmar sobre a alimentação?
- Até onde a resposta chega? Que componente atende às duas funções que falharam?

**Riscos e segurança:** Não deduza falta de energia apenas pela ausência de ICMP; não altere componentes sem evidência.

**Registro esperado:** Estado inicial do painel, resultados de configuração, rota, IP e nome antes e depois; justificativa da intervenção.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-02"></a>

## 02. WP-1047 — Portal não abre pelo nome

**Terminal** 

**Situação-problema:** Uma estação do Administrativo só abre o portal pelo endereço numérico. Há alternativa. ADM-02 • Outros computadores acessam normalmente.

**Proposta:** Compare a resolução com a conectividade e restabeleça a consulta pelo nome.

**Conhecimentos prévios:** Reconhecer a diferença entre nome de site e endereço numérico.

### Como trabalhar

1. Registre as formas de acesso relatadas e consulte o inventário.
2. Compare configuração local, conectividade numérica e consulta de nome; use a rota se precisar delimitar a falha.
3. Selecione a intervenção que sua hipótese sustenta.
4. Repita os testes e valide a missão.

### Perguntas para reflexão

- Qual forma de acesso ainda funciona?
- Que informação a estação precisa obter antes de usar o nome?

**Riscos e segurança:** Não confunda resolução de nomes com conectividade; evite modificar parâmetros que não estejam relacionados à hipótese.

**Registro esperado:** Comparação entre acesso por IP e nome, configuração observada e resultados posteriores.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-03"></a>

## 03. WP-1046 — Estação sem acesso externo à VLAN

**Terminal** 

**Situação-problema:** Um vendedor está impedido de emitir pedidos, sem alternativa. COM-01 • Impressão local funciona. O portal está fora da sub-rede.

**Proposta:** Localize a interrupção e restaure a rota até o servidor.

**Conhecimentos prévios:** Reconhecer endereços de redes diferentes com máscara /24 e a função do roteador.

### Como trabalhar

1. Identifique a estação, sua sub-rede e o destino no inventário.
2. Compare o funcionamento local com os testes de acesso ao servidor; execute configuração, consulta de nome e ping numérico.
3. Examine a rota e compare os parâmetros observados com o plano.
4. Selecione uma intervenção justificada, repita os testes e valide.

### Perguntas para reflexão

- Que tarefa funciona dentro do próprio setor?
- Qual endereço a estação usa para sair e qual consta no inventário?

**Riscos e segurança:** Impressão local não comprova acesso entre redes; não altere parâmetros indiscriminadamente.

**Registro esperado:** Configuração inicial, alcance local e remoto, saltos, intervenção e comparação posterior.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-04"></a>

## 04. WP-1045 — Conexão instável após troca de PC

**IP, DNS e DHCP** 

**Situação-problema:** Uma estação do Financeiro alterna entre conexão e falha. Há estação reserva. FIN-02 • Aviso de conflito após substituição. A reserva DHCP foi mantida.

**Proposta:** Elimine o conflito e teste gateway, portal e DNS.

**Conhecimentos prévios:** Reconhecer IP, máscara e gateway em uma ficha de configuração.

### Como trabalhar

1. Consulte a ficha da estação e as reservas no inventário.
2. Registre os valores iniciais de IPv4, máscara, gateway e DNS; execute **Testar conectividade e DNS**.
3. Compare os parâmetros com o plano e avalie os modos automático e manual disponíveis.
4. Aplique a configuração que sua investigação justificar e repita os testes.

### Perguntas para reflexão

- A qual equipamento pertence o endereço em uso?
- Seria suficiente escolher um endereço livre se existe uma reserva?

**Riscos e segurança:** Não escolha um endereço apenas por estar livre; preserve os parâmetros previstos. A negociação DHCP é simplificada.

**Registro esperado:** Comparação dos quatro parâmetros com o inventário e resultados de gateway, portal e DNS.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-05"></a>

## 05. WP-1044 — Estação no segmento errado

**Switch e VLAN** 

**Situação-problema:** Um computador do Comercial não recebe o perfil do setor. Trabalho interrompido. COM-03 • Mudança de mesa concluída. Enlace físico presente.

**Proposta:** Restaure a porta de acesso sem comprometer o isolamento entre setores.

**Conhecimentos prévios:** Distinguir porta física, setor e rede lógica.

### Como trabalhar

1. Localize a estação no inventário e identifique sua porta no painel do switch.
2. Compare estado de enlace, setor e VLAN com o plano; execute **Testar acesso e isolamento**.
3. Selecione apenas a porta relacionada ao chamado e avalie as opções disponíveis.
4. Aplique a mudança fundamentada e repita os testes de acesso e isolamento.

### Perguntas para reflexão

- Onde o inventário relaciona o nome da estação à porta?
- O que a luz de enlace permite concluir sobre o setor?

**Riscos e segurança:** Não modifique portas de infraestrutura, uplinks ou portas de outros setores; enlace ativo não comprova segmentação correta.

**Registro esperado:** Identificação da porta, configuração anterior e posterior, evidência de acesso e isolamento.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-06"></a>

## 06. WP-1043 — Falhas no cabeamento

**Cabeamento**

**Situação-problema:** Três pontos do Administrativo estão fora de uso. Há mesas alternativas. ADM-04 a ADM-06 • Após reorganização do rack, três enlaces caíram.

**Proposta:** Teste os três cabos, classifique cada falha, substitua e reteste.

**Conhecimentos prévios:** Saber que um cabo de rede possui condutores ligados a contatos numerados.

### Como trabalhar

1. Selecione um dos três pontos afetados e clique em **Medir continuidade**.
2. Compare os contatos locais e remotos e classifique a falha com base no mapa.
3. Use **Substituir cabo** após justificar sua classificação e clique em **Retestar**.
4. Repita o processo para cada ponto e utilize **Validar missão**.

### Perguntas para reflexão

- Qual posição desapareceu, ficou unida ou mudou de lugar?
- Como demonstrar que a troca resolveu cada ponto?

**Riscos e segurança:** Não manipule cabeamento físico real; continuidade não equivale a certificação de categoria ou velocidade.

**Registro esperado:** Mapa inicial, classificação fundamentada e reteste individual de cada cabo.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-07"></a>

## 07. WP-1042 — Lentidão no horário de pico

**Monitoramento**

**Situação-problema:** Todo o Comercial relata lentidão intermitente. O serviço continua disponível. Uplink P36 • Amostras de cinco minutos, coletadas em um dia fictício.

**Proposta:** Compare intervalos com a referência e recomende uma verificação.

**Conhecimentos prévios:** Ler horários, percentuais e medidas de tempo em milissegundos.

### Como trabalhar

1. Abra os gráficos de monitoramento e identifique as referências de cada indicador.
2. Examine as duas janelas de tempo e compare latência, perda e utilização.
3. Registre os horários e valores relevantes; selecione a interpretação e a próxima ação que as evidências sustentam.
4. Valide a missão e explicite quais informações ainda seriam necessárias.

### Perguntas para reflexão

- Como converter a posição do ponto em horário?
- Quais medidas variaram juntas? Que dado falta para explicar o motivo?

**Riscos e segurança:** Não atribua a lentidão a ataque ou tarefa específica apenas pela correlação dos indicadores.

**Registro esperado:** Comparação das duas janelas, valores observados, hipótese e recomendação de investigação.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-08"></a>

## 08. WP-1041 — Demora na primeira consulta

**Análise de tráfego**

**Situação-problema:** Um usuário do Administrativo relata espera no primeiro acesso. Há alternativa. ADM-01 • Amostra sintética de uma abertura do portal.

**Proposta:** Filtre a amostra, identifique onde ocorre a espera e interprete o transporte.

**Conhecimentos prévios:** Comparar tempos decimais em segundos e distinguir origem de destino.

### Como trabalhar

1. Examine a tabela de pacotes e utilize os filtros DNS e TCP; consulte os demais protocolos quando necessário.
2. Abra os detalhes e associe solicitações e respostas, observando origem, destino e transporte.
3. Calcule os intervalos de cada etapa usando a mesma unidade de tempo.
4. Registre sua interpretação, selecione as opções fundamentadas e valide a missão.

### Perguntas para reflexão

- Quais linhas correspondem à mesma pergunta?
- Onde começa e termina cada etapa da espera? Qual detalhe informa o transporte?

**Riscos e segurança:** Não confunda protocolo de aplicação com transporte; não atribua perda ou causa sem evidência. Caso o feedback contradiga os cálculos, registre a divergência.

**Registro esperado:** Filtros utilizados, intervalos calculados, identificação do transporte e limites da amostra.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-09"></a>

## 09. WP-1040 — Portal bloqueado após mudança

**Firewall**

**Situação-problema:** Todo o Comercial está sem acesso ao portal e sem alternativa. Roteador • A revisão da política coincidiu com a interrupção. DNS funciona.

**Proposta:** Libere apenas os serviços previstos e teste as restrições entre setores.

**Conhecimentos prévios:** Reconhecer serviços por destino, protocolo e porta lógica.

### Como trabalhar

1. Leia a política do firewall e os fluxos esperados; execute **Testar fluxos** para registrar o estado inicial.
2. Analise a ordem das regras e identifique qual regra decide cada fluxo.
3. Avalie as opções de alteração de ordem e ação, justificando a menor intervenção necessária.
4. Repita **Testar fluxos** e compare todos os fluxos com os requisitos, inclusive os que devem permanecer restritos.

### Perguntas para reflexão

- Onde termina a leitura das regras para cada fluxo?
- Que serviços devem continuar funcionando e quais acessos devem continuar restritos?

**Riscos e segurança:** Não libere acessos indiscriminadamente nem considere apenas o portal; preserve o princípio de menor privilégio.

**Registro esperado:** Ordem e ações antes e depois, regra aplicável e resultado de cada fluxo.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-10"></a>

## 10. WP-1039 — Alerta de acesso incomum

**Incidentes**

**Situação-problema:** Uma estação do Financeiro gerou um alerta crítico. Atendimento interrompido por precaução. FIN-03 • A equipe solicitou avaliação defensiva imediata.

**Proposta:** Analise a sequência, classifique o alerta e proponha contenção e recuperação.

**Conhecimentos prévios:** Ler uma sequência de eventos e diferenciar indício, hipótese e confirmação.

### Como trabalhar

1. Leia os alertas e use **Ordenar por horário**.
2. Construa uma linha do tempo e diferencie fatos, indícios e hipóteses.
3. Avalie as opções de classificação, contenção e recuperação, justificando suas escolhas.
4. Preencha **Análise e hipótese** e **Evidências observadas** antes de clicar em **Validar missão**.

### Perguntas para reflexão

- Qual horário descreve o turno e qual registra a verificação desse dado?
- Como limitar a exposição sem perder informações úteis? O que falta para afirmar autoria?

**Riscos e segurança:** Não apague registros, atribua autoria sem prova ou intervenha em máquinas reais; avalie o impacto das medidas e o retorno seguro.

**Registro esperado:** Linha do tempo, classificação justificada, proposta de contenção e recuperação e limites da evidência.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

<a id="atividade-11"></a>

## 11. WP-1038 — Homologação da rede local

**Homologação**

**Situação-problema:** Todos os setores aguardam a liberação da mudança. A rede anterior está disponível. Janela de manutenção • Perfil candidato ainda sem aceite.

**Proposta:** Aplique um perfil e aprove somente após quatro testes satisfatórios.

**Conhecimentos prévios:** Interpretar tempo de resposta, acesso a serviços e separação entre setores.

### Como trabalhar

1. Examine os quatro critérios de aceite e teste o perfil atual com **Testar e homologar**.
2. Compare os perfis candidatos disponíveis e registre resultados individuais.
3. Após cada mudança de perfil, execute novamente os testes de homologação.
4. Fundamente a decisão de aceite ou recusa considerando todos os critérios simultaneamente.

### Perguntas para reflexão

- Que requisitos continuam pendentes mesmo com o portal disponível?
- Por que uma medida sem resposta não pode contar como bom desempenho?

**Riscos e segurança:** Não some resultados de perfis distintos; não aprove apenas porque um serviço está disponível; ausência de resposta não é bom desempenho.

**Registro esperado:** Tabela comparativa de perfis com gateway, latência, isolamento e portal; decisão de aceite fundamentada.

**Conclusão da atividade:** siga o fluxo comum de validação, encerramento e exportação do parecer.

---

## Modelo de parecer (preenchimento individual)

Preencha com as suas próprias observações, sem dados reais. Os campos iniciais de encerramento são análise e hipótese, evidências observadas e conclusão. Cada um deve conter pelo menos oito caracteres úteis e uma sequência de três letras; o limite é de 1.500 caracteres por campo. Esse requisito de preenchimento não equivale à qualidade técnica.

| Campo | O que registrar |
| --- | --- |
| Identificação | Código do chamado (conferir no formulário). |
| Objetivo | O que se pretende investigar ou verificar. |
| Contexto | Sintomas, abrangência, urgência e condições iniciais. |
| Análise e hipótese | Explicação provisória e alternativas consideradas. |
| Evidências observadas | Dados obtidos na simulação, com unidade e contexto. |
| Procedimentos | Testes, intervenções e validação antes/depois. |
| Conclusão | Resultado, justificativa, riscos remanescentes e limites. |
| Referências | Inventário, painel, chamado e materiais consultados. |

Identifique testes não realizados; não apresente resultados esperados como observados. Exporte o arquivo `.md` antes de reiniciar. A publicação em Git/GitHub, se solicitada posteriormente, exige revisão e autorização.

## Checklist de conclusão

- [ ] Triagem justificada.
- [ ] Hipótese sustentada por evidências, com alternativas consideradas.
- [ ] Procedimentos realizados exclusivamente na simulação.
- [ ] Riscos e efeitos sobre outros serviços considerados.
- [ ] Validação registrada; divergências ou testes não realizados identificados.
- [ ] Parecer revisado e exportado.

[Voltar à apresentação](README.md)
