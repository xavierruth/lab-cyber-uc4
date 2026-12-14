import {ticket,status,priority,sla,points,pad,fields,host,server,paired,good,cables,samples,flows,policy,rules,decide,profiles,criteria,milestones} from './domain.js'
const paths={
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 list:'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4z M15 5v2m0 4v2m0 4v2',
 inventory:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M8 4l9 5',
 srv:'M3 4h18v16H3z M7 9l3 3-3 3m6 0h4',
 ip:'M8 3h8v6H8z M3 15h7v6H3z M14 15h7v6h-7z M12 9v3m-6 3v-3h12v3',
 sw:'M3 6h18v12H3z M7 11v2m3-2v2m3-2v2m4-2v2',
 wire:'M4 3v5m4-5v5M2 8h8v3H2z M6 11v5a4 4 0 0 0 8 0V8a3 3 0 0 1 6 0v5m-2 0h4v5h-4z',
 watch:'M2 12h5l3-9 4 18 3-9h5',
 trace:'M4 7h16l-4-4m4 14H4l4 4',
 fw:'M12 22C3 18 4 12 4 5l8-3 8 3c0 7 1 13-8 17z M9 12l2 2 4-5',
 incident:'M12 3 2 20h20z M12 9v4m0 3v.5',
 qa:'M9 5H5v16h14V5h-4M9 3h6v4H9z M8 14l3 3 5-6',
 doc:'M5 3h9l5 5v13H5z M14 3v6h5M9 13h6m-6 4h5',
 trophy:'M7 3h10v6a5 5 0 0 1-10 0z M7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 2v6m-5 1h10',
 arrow:'M4 12h16m-6-6 6 6-6 6',next:'M9 6l6 6-6 6',menu:'M3 6h18M3 12h18M3 18h18',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 check:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7',
 book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 reset:'M4 5v6h6M4 11a8 8 0 1 1 1 6',
 hint:'M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zM10 21h4',
 warning:'M12 3 2 21h20L12 3zm0 6v5m0 3v1'
}
export const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
export const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const link=(url,label,cls='')=>`<a class="${cls}" href="#${url}">${label}</a>`
export const btn=(action,label,value='',cls='')=>`<button type="button" data-action="${action}" data-value="${value}" class="${cls}" ${cls==='selected'?'aria-pressed="true"':''}>${label}</button>`
const box=(title,body)=>`<section class="card"><h2>${title}</h2>${body}</section>`
const table=(labels,rows)=>`<div class="scroll" tabindex="0"><table><thead><tr>${labels.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const tag=c=>`<span class="tag p${priority(c)}">${['','Alta','Média','Baixa'][priority(c)]}</span>`
const head=(a,b,action='')=>`<div class="head"><div><h1>${a}</h1><p id="subtitle">${b}</p></div>${action}</div>`
const labIcon=c=>icon(c.term?'srv':c.id)
export function login(){
 return `<section class="entry card">
 <div class="intro">
 <div class="brand"><img width="38" height="38" src="./assets/logo.svg" alt="">WePurple <span>Lab</span></div>
 <div><div class="eyebrow">Segurança Cibernética · UC4</div><h2>Manutenção de redes locais</h2></div>
 </div>
 <form id="login" autocomplete="off">
 <h1>Entrar no laboratório</h1>
 <p>Use o mesmo nome neste navegador para retomar seus chamados e sua pontuação.</p>
 <label for="student">Nome completo</label>
 <input id="student" required maxlength="120" placeholder="Nome e sobrenome" aria-describedby="nameError privacy" dir="auto">
 <p id="nameError" role="alert"></p>
 <button class="primary">Entrar ${icon('arrow')}</button>
 <small id="privacy">A sessão continua ao atualizar esta aba. Seu nome aparece nos relatórios. Quem digitar o mesmo nome neste navegador poderá acessar seu progresso sem senha. Ao terminar, clique em Sair.</small>
 </form></section>`
}
export function nav(m,state,page,name='Aluno'){
 const pos=['dns','route'].includes(page)?'srv':page
 const item=(id,label,data='')=>`<a href="#${id}" ${pos===id?'aria-current="page"':''}>${icon(id)}${label}${data}</a>`
 return `<div class="brand"><img width="36" height="36" alt="" src="./assets/logo.svg">WePurple <span>Lab</span>${btn('menu','Fechar','','mobile')}</div>
 <nav><h3>Principal</h3>${item('home','Visão geral')}${item('list','Chamados','<b>'+m.cases.filter(c=>!state.items[c.id].done).length+'</b>')}${item('inventory','Inventário')}
 <h3>Laboratórios</h3>${m.cases.filter(c=>!c.term||!c.index).map(c=>item(c.id,c.lab)).join('')}
 <h3>Registros</h3>${item('doc','Parecer técnico')}</nav>
 <div class="account"><div><small>Perfil local</small><bdi>${esc(name)}</bdi></div>${btn('logout','Sair')}</div>`
}
export function bar(label){
 return `<div class="row">${btn('menu',icon('menu')+' Menu','','mobile')}<span class="wide">WePurple Lab</span>${icon('next')}<strong>${label}</strong></div><div class="row"><span class="local">Simulação local</span>${link('help',icon('book')+' Guia','guide')}</div>`
}
export function progress(c,s,compact=false){
 const {steps,count,percent,next}=milestones(s)
 const meter=`<progress aria-label="Progresso de ${ticket(c)}" max="100" value="${percent}">${percent}%</progress>`
 if(compact)return `<span class="mini-meter">${meter} ${percent}%</span>`
 return `<div class="split"><strong>Progresso do chamado</strong><b>${percent}%</b></div>
 ${meter}<ol>${steps.map(([label,ok],i)=>`<li class="${ok?'passed':''}"><span>${ok?'✓':i+1}</span>${label}</li>`).join('')}</ol>
 <small>${count} de ${steps.length} etapas concluídas · ${next||'Relatório disponível para download.'}</small>`
}
function ticketRows(cases,state,full){
 return cases.map(c=>link(c.id,`<span class="tile">${labIcon(c)}</span><div><strong>${c.title}</strong><small>${ticket(c)} · ${c.lab}${full?' · '+status(state.items[c.id])+' · SLA '+sla(c)+' h':''}</small>${progress(c,state.items[c.id],true)}</div>${tag(c)}${icon('next')}`,'ticket')).join('')
}
export function list(m,state,filter='Todos'){
 const closed=filter==='Encerrado'
 const done=m.cases.filter(c=>state.items[c.id].done).length
 const cases=m.cases.filter(c=>state.items[c.id].done===closed&&(filter==='Todos'||status(state.items[c.id])===filter))
 const tab=(value,label,count,active)=>`<button type="button" data-action="queue" data-value="${value}" aria-pressed="${active}">${label} <b>${count}</b></button>`
 return head('Chamados','Selecione um chamado para investigar ou consultar o relatório.')+
 `<section class="card queue"><div class="queue-tabs" role="group" aria-label="Situação dos chamados">
 ${tab('Todos','Chamados abertos',m.cases.length-done,!closed)}
 ${tab('Encerrado','Chamados encerrados',done,closed)}</div>
 ${closed?'<p>Abra um chamado encerrado para baixar o relatório PDF.</p>':select('filterList','Filtrar por situação',['Todos','Aberto','Em andamento','Validado'],filter)}
 ${ticketRows(cases,state,true)||'<p role="status">Nenhum chamado nesta situação.</p>'}</section>`
}
export function home(m,state,name='Aluno'){
 const items=Object.values(state.items),total=items.length
 const open=m.cases.filter(c=>!state.items[c.id].done),done=total-open.length
 const pending=open.filter(c=>state.items[c.id].started)
 const next=pending.find(c=>c.id===state.last)||pending[0]||open[0]
 const score=items.reduce((n,s)=>n+points(s),0)
 const stats=[['list','Não iniciados',open.length-pending.length],['clock','Em atendimento',pending.length],['check','Encerrados',done],['trophy','Pontuação',score+' <small>XP</small>']]
 const percent=Math.round(done*100/total)
 return head('Visão geral','<bdi>'+esc(name)+'</bdi> · '+done+' de '+total+' chamados encerrados','<span class="uc">UC4 · Planejar e Executar a Manutenção de Redes Locais de Computadores</span>')+
 `<div class="stats">${stats.map(([k,label,value])=>`<div class="card"><span class="tile ${k}">${icon(k)}</span><div>${label}<strong>${value}</strong></div></div>`).join('')}</div>
 <section class="hero"><div><div class="eyebrow">${icon('srv')}${next?pending.length?'Continuar missão':'Próxima missão':'Missões concluídas'}${next?' <span>•</span> '+ticket(next):''}</div>
 <h2>${next?next.title:'Todos os chamados encerrados'}</h2>
 <p>${next?next.summary:'Revise as evidências e exporte seus pareceres técnicos.'}</p>
 ${link(next?.id||'doc',(next?pending.length?'Retomar missão':'Iniciar missão':'Ver pareceres')+icon('arrow'),'button')}</div></section>
 <div class="columns"><section class="card"><div class="split"><h2>Chamados pendentes</h2>${link('list','Ver todos '+icon('arrow'))}</div>
 ${ticketRows(open.slice(0,4),state,false)||'<p>Fila concluída.</p>'}</section>
 <section class="card progress"><h2>Seu progresso</h2>
 <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53"/><circle cx="60" cy="60" r="53" pathLength="100" stroke-dasharray="${percent} 100"/></svg><strong>${percent}%</strong><small>${done} de ${total} missões</small></div>
 <div class="xp">${icon('trophy')} ${score} de ${total*100} XP</div>${link('help','Como ganhar pontos?')}</section></div>`
}
export function inventory(m){
 return head('Inventário','Plano esperado da WePurple · 35 estações, 2 APs, 1 servidor e 1 roteador.')+
 box('Rede de referência',`<p>Switch de 48 portas • 39 ocupadas • CAT5e nas estações e CAT6 na infraestrutura. P36 transporta as três VLANs até o roteador. APs em acesso simples.</p>
 <p>Redes 10.4.VLAN.0/24 • gateway final .1 • reservas DHCP conforme tabela. DNS e HTTPS em ${host} (${server}). Setores isolados, com exceções para os serviços autorizados.</p>`+
 table(['Porta','Ativo','Função','VLAN','IPv4'],m.devices.map((d,i)=>[i+1,d.name,d.sector,d.vlan,d.ip])))
}
export function help(){
 return head('Guia do laboratório','UC4 · Planejar e executar a manutenção de redes locais de computadores.')+
 box('Fluxo de atendimento',`<ol><li>Abra um chamado. Leia o relato e consulte o ${link('inventory','inventário')}.</li><li>Classifique impacto e urgência. Investigue antes de intervir e registre o que observou.</li><li>Teste o resultado e revise o feedback. Pistas ficam disponíveis após uma tentativa.</li><li>Confirme a triagem, a validação e a conclusão para encerrar. Complete e baixe o parecer em Markdown.</li></ol>
 <p>Ao encerrar, use <strong>Baixar relatório PDF</strong> na missão ou no parecer. O relatório inclui seu nome, a pontuação e o tempo com o chamado visível até o encerramento. A contagem pausa ao sair da missão ou ocultar a aba. O tempo não muda seus pontos.</p>
 <p>Atualizar esta aba mantém a sessão ativa. Use <strong>Sair</strong> no menu lateral para trocar de aluno sem apagar o progresso. Nos registros, use dados fictícios.</p>`)+
 box('Pontuação e armazenamento','<p>Validação da missão distribui 20 XP pelo diagnóstico e 50 XP pelo resultado correto. O encerramento vale mais 30 XP. Repetições não acumulam pontos. Alterações podem exigir nova validação. O tempo de leitura não afeta a avaliação.</p><p>O progresso fica neste navegador quando o armazenamento está disponível. Reiniciar apaga também os registros correspondentes. Exporte antes de reiniciar.</p>'+btn('resetAll','Reiniciar todo o laboratório'))
}
function select(key,label,options,value,prompt=false){
 return `<label>${label}<select data-field="${key}">${prompt?'<option value="">Selecione</option>':''}${options.map((x,i)=>{
 const [v,text]=Array.isArray(x)?x:[prompt?String(i+1):x,x]
 return `<option value="${esc(v)}" ${v===value?'selected':''}>${esc(text)}</option>`
 }).join('')}</select></label>`
}
const notes=keys=>keys.map(k=>`<label>${fields[k]}<textarea maxlength="1500" rows="3" data-note="${k}"></textarea></label>`).join('')
const pdfButton=s=>s.done?btn('pdf','Baixar relatório PDF','','primary'):''
export function doc(m,c,s,name='Aluno'){
 return head('Parecer técnico','<bdi>'+esc(name)+'</bdi> · Registre dados fictícios e diferencie o observado do esperado.')+
 box(ticket(c)+' · '+c.title,select('document','Chamado',m.cases.map(x=>ticket(x)+' · '+x.title),ticket(c)+' · '+c.title)+
 '<p>'+link(c.id,'Voltar à missão '+icon('arrow'))+'</p><div class="grid">'+notes(Object.keys(fields))+'</div><p id="docResult">Validação simulada • '+esc(s.result||'Sem teste vigente')+'</p>'+
 '<div class="actions"><span id="pdfAction">'+pdfButton(s)+'</span>'+btn('download','Baixar parecer .md')+'</div><p>O PDF fica disponível ao encerrar o chamado. Para o Markdown, complete os sete campos com pelo menos 8 caracteres cada.</p><p id="docFeedback" role="status"></p>')
}
function tools(m,c,s){
 const t=s.tool
 const choice=(k,label,options)=>select(k,label,options,t[k],true)
 if(c.term)return `<p>Use <code>help</code> para ver os comandos e alvos registrados. Servidor · ${server} · ${host}</p>
 <div class="terminal"><pre id="history" role="log"></pre><form id="console"><label for="command">WP &gt;</label><input id="command" maxlength="100" autocomplete="off" aria-label="Comando simulado" placeholder="Digite help"><button>Enviar</button></form></div>
 <p>Estado do adaptador do servidor • ${t.seen.includes('ip')?(c.id==='srv'&&t.fix!=='nic'?'interface lógica desativada':'ativo'):'aguarda teste pelo IP do servidor'}. A falta de resposta ICMP isolada não comprova desligamento.</p>
 <p>Antes de intervir, confira a configuração local, a resolução de portal.wepurple.test e o alcance pelo IP do servidor. Cada intervenção parte do estado inicial do caso.</p><div class="row wrap">${['Restaurar adaptador','Corrigir DNS','Corrigir gateway'].map((name,i)=>btn('fix',name,['nic','dns','gw'][i],t.fix===['nic','dns','gw'][i]?'selected':'')).join('')}</div>`
 switch(c.id){
 case 'ip':return '<p>Perfil de FIN-02 • '+(t.auto?'Concessão automática':'Configuração manual')+'</p>'+btn('auto',t.auto?'Usar configuração manual':'Obter por DHCP')+
 '<div class="grid">'+['IPv4','Máscara','Gateway','DNS'].map((label,i)=>`<label>${label}<input data-ip="${['ip','mask','gw','dns'][i]}" maxlength="15" inputmode="decimal" ${t.auto?'readonly':''}></label>`).join('')+'</div>'
 case 'sw':{
 const d=m.devices[t.port-1],v=t.ports[t.port-1]
 return '<p>Selecione uma porta de estação (1–35). P36 a P39 são infraestrutura protegida. Pontos verdes indicam enlace ativo.</p><div class="ports">'+Array.from({length:48},(_,i)=>{
 const active=i<35?t.ports[i]:i<39
 return `<button type="button" data-action="port" data-value="${i+1}" ${i>=35?'disabled':''} aria-label="Porta ${i+1} ${active?'ativa':'sem enlace'}" class="${t.port===i+1?'selected ':''}${active?'lit':''}">${pad(i+1)}</button>`
 }).join('')+'</div><p>P'+t.port+' • '+d.name+' • '+d.sector+' • '+(v?'Ativa • 1 Gb/s • access VLAN '+v:'Desabilitada • sem enlace')+'</p><div class="row wrap">'+[10,20,30,0].map(x=>btn('vlan',x?'Ativar VLAN '+x:'Desabilitar',x,v===x?'selected':'')).join('')+'</div>'
 }
 case 'wire':{
 const i=t.line,n=t.stage[i]
 return '<div class="row wrap">'+t.stage.map((v,j)=>btn('line','ADM-0'+(4+j)+(v===3?' ✓':''),j,j===i?'selected':'')).join('')+'</div><pre class="tester">Local   '+good+'\nRemoto  '+(n===1?cables[i]:n===3?good:'aguarda medição')+'</pre><p>— sem contato • [ ] contatos unidos • sequência remota por pino local</p>'+
 btn('measure',n>=2?'Retestar':'Medir continuidade')+(n<2?select('answer','Falha identificada',['',...paired],t.answer[i])+btn('replace','Substituir cabo'):'<p>Substituído • '+(n===3?'continuidade normal':'aguarda reteste')+'</p>')
 }
 case 'watch':return '<div class="row">'+[8,10].map((h,i)=>btn('interval',h+'h00 – '+h+'h25',i,t.interval===i?'selected':'')).join('')+'</div><p>Seis medições em intervalos de 5 minutos. Valores na ordem temporal.</p><div class="charts">'+['Latência (ms)','Perda (%)','Utilização (%)'].map((label,i)=>{
 const data=samples[t.interval*3+i]
 return `<div><strong>${label}</strong><svg class="plot" viewBox="0 0 110 54" aria-hidden="true"><polyline points="${data.map((v,j)=>[j*20+5,50-45*v/[130,10,100][i]].join(',')).join(' ')}"/></svg> ${data.join(' · ')}<small>Referência ≤ ${[20,1,60][i]}</small></div>`
 }).join('')+'</div>'+choice('peak','Comportamento',['Estável em toda a manhã','Pico conjunto às 10h15','Somente perda às 08h10'])+choice('next','Próxima ação',['Comparar uso do enlace e agenda de cópias','Declarar ataque confirmado','Ignorar o período de pico'])
 case 'trace':return select('filter','Filtrar protocolo',['Todos','ICMP','DNS','TCP','UDP'],t.filter)+
 '<p>DNS aparece também no filtro de transporte UDP. Selecione o tempo para abrir detalhes.</p>'+
 table(['Tempo (s)','Protocolo','Origem','Destino'],m.packets.flatMap(([time,p,a,b],i)=>t.filter==='Todos'||t.filter===p||t.filter==='UDP'&&p==='DNS'?[[btn('packet',time,i,i===t.detail?'selected':''),p,a,b]]:[]))+
 '<p>Pacote '+(t.detail+1)+' · '+m.packets[t.detail][4]+'</p>'+
 choice('delay','Onde houve maior espera?',[['icmp','Eco ICMP'],['dns','Resolução de nome'],['tcp','Estabelecimento TCP']])+
 choice('transport','Transporte da consulta de nome observada',[['tcp','TCP'],['udp','UDP'],['icmp','ICMP']])
 case 'fw':return '<p>Origem Comercial • primeira correspondência vence. Padrão bloquear. Apenas HTTPS do portal e DNS são autorizados.</p>'+
 t.order.map(([id,a],i)=>`<div class="rule"><strong>${i+1}. ${rules[id]}</strong>${btn('toggle',a?'Permitir':'Bloquear',i)}${i?btn('up','Subir',i):''}${i<2?btn('down','Descer',i):''}</div>`).join('')+
 '<h3>Prévia dos fluxos simulados</h3>'+table(['Fluxo','Esperado','Atual','Origem'],flows.map((f,i)=>{
 const [v,label]=decide(t.order,i),word=b=>b?'Permitir':'Bloquear'
 return [(i+1)+'. '+f,word(policy[i]),word(v),label]
 }))
 case 'incident':return btn('sort','Ordenar por horário')+table(['Hora','Evento em FIN-03'],t.sort?[...m.logs].sort():m.logs)+
 choice('kind','Classificação',['Falha de cabo','Suspeita de uso indevido','Autoria confirmada'])+
 choice('contain','Contenção',['Isolar estação e preservar registros','Apagar registros','Manter sessão sem revisão'])+
 choice('recover','Recuperação',['Liberar imediatamente','Revisar acessos, validar integridade e monitorar retorno','Desligar toda a rede'])+'<p>Inclua hipótese e evidências no registro antes de validar.</p>'
 case 'qa':return '<p>Selecione um perfil candidato e execute a bateria de testes.</p><div class="row wrap">'+profiles.map(([label],i)=>btn('profile',label,i,t.profile===i?'selected':'')).join('')+'</div>'+
 table(['Critério','Resultado'],criteria.map((x,i)=>[x,t.results.length?(t.results[i]?'Aprovado':'Reprovado')+(i===1?' • '+(profiles[t.profile][1]?profiles[t.profile][2]+' ms':'sem resposta'):''):'Pendente']))
 }
}
export function mission(m,c,s,name='Aluno'){
 const triage=(k,title,opts)=>select(k,title,opts,s[k]===''?'':String(+s[k]+1),true)
 const labels={ip:'Testar conectividade e DNS',sw:'Testar acesso e isolamento',fw:'Testar fluxos',qa:'Testar e homologar'}
 return head(c.title,ticket(c)+' · '+c.lab+' · '+status(s)+' · '+points(s)+' XP',btn('reset',icon('reset')+' Reiniciar'))+
 '<div class="student"><bdi>'+esc(name)+'</bdi></div>'+
 (c.term?'<div class="row wrap tabs">'+m.cases.slice(0,3).map(o=>link(o.id,ticket(o)+' · '+o.title,o===c?'button selected':'button')).join('')+'</div>':'')+
 '<section class="card mission-progress" id="missionProgress" aria-label="Etapas do chamado">'+progress(c,s)+'</section>'+
 `<div class="columns work"><div>${box('Chamado '+ticket(c),`<p>${c.summary}</p><p>${c.initial}</p><strong>Objetivo</strong><p>${c.goal}</p>${link('inventory','Consultar inventário '+icon('arrow'))}`)}
 ${box(c.lab+' · Simulação',tools(m,c,s)+'<div class="actions">'+btn('validate',labels[c.id]||'Validar missão','','primary')+btn('hint','Pista '+s.hints+'/2')+'</div>'+c.hints.slice(0,s.hints).map(x=>'<p>• '+x+'</p>').join('')+(s.result?'<p class="result">'+(s.valid?'Validado • ':'Revisar • ')+esc(s.result)+'</p>':''))}
 </div><div>
 <div class="notice" tabindex="-1" role="status" id="feedback">${esc(s.feedback||'Investigue os sintomas e registre as evidências. Use apenas dados fictícios.')}</div>
 <div id="pdfAction" class="completed">${pdfButton(s)}</div>
 ${box('Triagem e registro','<p>Impacto alto para dois ou mais afetados. Urgência alta quando não há alternativa.</p><small>Dois critérios altos → P1 (2 h) · um → P2 (4 h) · nenhum → P3 (8 h). Início fictício às 09h00.</small>'+
 triage('impact','Impacto',['Individual','Alto'])+triage('urgent','Urgência',['Normal','Alta'])+
 btn('assess',s.triage?'Triagem confirmada · P'+priority(c):'Confirmar triagem')+
 notes(['hyp','evidence','end'])+'<p>Use ao menos 8 caracteres por campo. O encerramento exige triagem e missão validadas.</p>'+
 btn('close',s.done?'Encerrado ✓':'Encerrar chamado','','primary')+'<p>'+link('doc','Completar parecer '+icon('arrow'))+'</p>')}
 </div></div>`
}
