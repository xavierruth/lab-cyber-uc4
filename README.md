# WePurple Lab

> Simulador educacional da Unidade Curricular 4: Planejar e Executar a Manutenção de Redes Locais de Computadores | Técnico em Segurança Cibernética — UC4

## Apresentação

O WePurple Lab coloca o estudante no papel de um profissional de suporte de uma empresa fictícia. A proposta é investigar chamados, interpretar evidências, planejar intervenções seguras, testar resultados e documentar decisões. Não é uma ferramenta de administração de redes reais.

**Público:** estudantes e docentes. Recomenda-se conhecimento básico de Ethernet, switches, VLANs, roteadores e pontos de acesso (APs).

**Unidade curricular 4:** Planejar e Executar a Manutenção de Redes Locais de Computadores.
**Curso:** Técnico em Segurança Cibernética

## Navegação

- [Guia de atividades e situações-problema](guia-atividades/ATIVIDADES.md)
- [Cenário](#cenário)
- [Como utilizar](#como-utilizar)
- [Módulos](#módulos)
- [Segurança e limites](#segurança-e-limites)
- [Acompanhamento da aprendizagem](#acompanhamento-da-aprendizagem)

## Cenário

A WePurple possui 35 computadores distribuídos em Administrativo (10), Financeiro (10) e Comercial (15), um switch gerenciável de 48 portas, um roteador, dois APs e um servidor interno. A rede utiliza cabeamento CAT5e/CAT6 e VLANs 10, 20 e 30. No modelo de conexão direta são 39 portas ocupadas e 9 livres. Consulte o inventário para conhecer o plano de cada equipamento.

Cada missão começa em uma cópia independente da topologia. Uma alteração em um chamado não constitui uma correção acumulada para os demais.

## Como utilizar

1. Abra o endereço da plataforma disponibilizado pelo responsável. O uso pedagógico é previsto pelo navegador, sem instalação de ferramentas de redes ou máquinas virtuais.
2. Entre com seu nome completo. Explore o painel, o inventário e a central de chamados.
3. Consulte o [guia de atividades](guia-atividades/ATIVIDADES.md) e escolha a missão indicada.
4. Leia o relato, confirme a triagem, investigue e registre evidências antes de intervir.
5. Utilize somente os controles do simulador. Compare o estado anterior com o posterior e valide a missão.
6. Preencha o parecer, encerre o chamado quando os requisitos forem satisfeitos e baixe o relatório PDF. Para o Markdown, complete os sete campos.
7. Exporte seus registros antes de reiniciar uma missão ou a turma. O progresso local depende da disponibilidade do armazenamento do navegador.

## Perfil local e relatórios

Entre com nome completo. Atualizar a página mantém a sessão ativa na mesma aba. Para trocar de aluno, clique em **Sair**. A sessão termina e os chamados, os tempos, os pareceres e a pontuação continuam salvos no perfil. O mesmo nome neste navegador recupera o mesmo perfil, inclusive para homônimos. Em máquinas compartilhadas, oriente a turma a clicar em **Sair** no menu lateral. A entrada não verifica identidade.

Use HTTPS ou localhost e uma aba por perfil. O nome fica no `sessionStorage` da aba e aparece nos downloads. O botão **Sair** remove a sessão dessa aba e preserva o progresso no `localStorage`. Em uma nova sessão, entre novamente com o mesmo nome. Se o navegador bloquear o armazenamento da sessão, será necessário informar o nome após atualizar. O navegador associa os registros a um identificador SHA-256 do nome, sem distinguir maiúsculas e minúsculas ou espaços repetidos. Acentos importam. Quem souber o nome poderá abrir os registros locais. Se o armazenamento ou a API de criptografia estiver indisponível, o progresso fica apenas em memória. Os registros anônimos anteriores ficam separados, sem atribuição automática a um aluno.

Em **Chamados**, a guia **Chamados abertos** inclui os casos em andamento e os validados que ainda aguardam encerramento. A guia **Chamados encerrados** reúne as atividades concluídas. Cada guia exibe sua quantidade.

A barra do chamado mostra cinco etapas de 20% cada. O simulador confere triagem, diagnóstico, validação, preenchimento dos três registros obrigatórios e encerramento. A barra indica o próximo passo e pode recuar após alterações. A pontuação em XP segue os critérios de avaliação próprios.

As pistas e os avisos aparecem em janelas. Use **Entendi**, o botão de fechar ou **Esc** para voltar. A primeira pista exige uma tentativa de validação.

O tempo de resolução soma os períodos em que o chamado está aberto na aba visível até o encerramento. A contagem pausa nas demais telas e ao ocultar a aba, inclusive durante a consulta ao inventário. Se uma alteração reabrir o caso, a contagem continua. Reiniciar a missão zera seu tempo. A duração não afeta XP nem o SLA fictício.

Ao encerrar, clique em **Baixar relatório PDF** na janela de conclusão. Se escolher **Agora não** ou fechar a janela, o botão continua disponível na missão e em **Parecer técnico**. O PDF inclui nome, chamado, pontuação, tempo de resolução, validação e os campos preenchidos. Para incluir mais detalhes, complete o parecer e baixe novamente.

Para teste local com Node já disponível, execute `node server.mjs` e acesse http://127.0.0.1:8080/. Na hospedagem estática, disponibilize apenas `index.html`, `assets/`, `css/`, `js/` e `data/`. Mantenha a documentação docente, os testes e suas evidências fora da publicação.

## Módulos

| Módulo | Finalidade |
| --- | --- |
| Dashboard | Acompanhar chamados e progresso. |
| Chamados e SLA | Classificar impacto, urgência e prioridade. |
| Terminal | Investigar conectividade, configuração e resolução de nomes. |
| IP, DNS e DHCP | Conferir configurações com o inventário. |
| Switch e VLAN | Investigar portas, acesso e isolamento. |
| Cabeamento | Interpretar medições virtuais e retestar cabos. |
| Monitoramento | Comparar latência, perda e utilização. |
| Análise de tráfego | Interpretar amostras sintéticas de pacotes. |
| Firewall | Avaliar políticas e fluxos autorizados. |
| Incidentes | Analisar alertas e propor resposta defensiva. |
| Homologação | Verificar requisitos de aceite. |
| Documentação | Baixar o relatório do chamado em PDF e o parecer em Markdown. |
| Gamificação | Acompanhar diagnóstico, validação e conclusão. |

## Metodologia

A abordagem Ação–Reflexão–Ação começa com uma situação-problema, passa pela investigação e discussão de hipóteses e termina com uma intervenção simulada (ou proposta fundamentada), validação e reflexão. O estudante deve distinguir relato, hipótese, evidência e conclusão. Em duplas, os papéis de operador e relator podem ser alternados.

## Segurança e limites

- O escopo é exclusivamente local, fictício e defensivo. Não utilize o terminal do sistema operacional, equipamentos reais ou a rede institucional para reproduzir as missões.
- No terminal simulado, use somente comandos e alvos cadastrados. Não realize varreduras, exploração, ataques ou captura de tráfego real.
- Não insira nomes de pessoas, credenciais, IPs reais ou dados institucionais nos registros.
- Preserve a configuração planejada e altere apenas o necessário; registre o estado anterior e os efeitos da intervenção.
- Exporte localmente e revise o parecer antes de qualquer compartilhamento autorizado.
- O modelo simplifica protocolos e medições. Continuidade não certifica desempenho de cabos; ausência de resposta ICMP não comprova falta de energia; correlação não comprova ataque.
- Não substitui manutenção física supervisionada nem certifica competência prática.

O nome é usado localmente. O laboratório não envia registros, nomes ou relatórios a servidores. A separação do material docente é pedagógica, não um mecanismo antifraude.

## Acompanhamento da aprendizagem

A plataforma prevê 20 XP por diagnóstico, 50 XP por validação e 30 XP por encerramento, totalizando 100 XP por missão. Repetições não acumulam pontos e alterações podem invalidar resultados anteriores. O tempo estimado das atividades não é o SLA fictício nem um critério isolado de aprendizagem.

A avaliação qualitativa pode considerar triagem (1 ponto), sequência de testes (2), hipótese e evidência (2), segurança da intervenção (2), validação (1) e parecer (2). O preenchimento do formulário não substitui a análise técnica docente.

## Próximo passo

Siga o [README de atividades](guia-atividades/ATIVIDADES.md). Ele contém a sequência recomendada, objetivos, procedimentos de investigação, cuidados e registros esperados, sem respostas prontas.
