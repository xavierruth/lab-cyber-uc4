export const server='10.4.10.2', host='portal.wepurple.test'
export const pad=n=>String(n).padStart(2,'0')
export const ticket=c=>'WP-'+(1048-c.index)
export const priority=c=>3-c.impact-c.urgent
export const sla=c=>[0,2,4,8][priority(c)]
export function model(data){
 const pcs=data.sectors.flatMap(([sector,vlan,n],i)=>Array.from({length:n},(_,j)=>({
  name:['ADM','FIN','COM'][i]+'-'+pad(j+1), sector,vlan,ip:'10.4.'+vlan+'.'+(11+j)
 })))
 const devices=pcs.concat([
  {name:'Roteador',sector:'Uplink',vlan:'10/20/30',ip:'Final .1 por VLAN'},
  {name:'AP-01',sector:'Administrativo',vlan:10,ip:'10.4.10.3'},
  {name:'AP-02',sector:'Comercial',vlan:30,ip:'10.4.30.3'},
  {name:'Servidor',sector:'Portal e DNS',vlan:10,ip:server}
 ])
 const cases=data.cases.map(([id,title,lab,summary,initial,goal,impact,urgent,hints],index)=>
 ({id,title,lab,summary,initial,goal,impact,urgent,hints,index,term:index<3}))
 return {...data,devices,cases}
}
export const fields={objective:'Objetivo',context:'Contexto',hyp:'Análise e hipótese',evidence:'Evidências observadas',steps:'Procedimentos',end:'Conclusão',refs:'Referências'}
export const blank=()=>Object.fromEntries(Object.keys(fields).map(k=>[k,'']))
export const profiles=[
 ['Atual',true,85,false,true],['A • Ajustar capacidade',true,12,false,true],
 ['B • Restaurar segmentação',true,85,true,true],['C • Revisar capacidade e políticas',true,12,true,true],
 ['D • Suspender serviços',false,0,true,false]]
export const criteria=['Gateway acessível','Latência até 30 ms','Setores isolados','Portal disponível']
export const cables=['1 2 — 4 5 6 7 8','1 2 3 [4+5] 6 7 8','2 1 3 4 5 6 7 8']
export const good='1 2 3 4 5 6 7 8'
export const paired=['Aberto','Curto','Inversão']
export const samples=[[12,14,11,13,10,12],[0,0,0,0,0,0],[31,40,38,43,37,36],
 [15,23,86,124,110,20],[0,1,4,7,6,0],[40,55,95,99,97,52]]
export const flows=['Comercial → Portal • TCP 443','Comercial → DNS • UDP 53','Comercial → Financeiro • TCP 443','Comercial → Servidor • TCP 22']
export const rules=['Portal • TCP 443','DNS • UDP 53','Qualquer destino e serviço']
export const policy=[true,true,false,false]
export function decide(order,i){
 const r=order.find(([id])=>id===2||id===i&&i<2)
 return [r?.[1]??false,r?'Regra '+(order.indexOf(r)+1):'Padrão']
}
export const toolState={
 srv:{fix:'',seen:[],history:[]},dns:{fix:'',seen:[],history:[]},route:{fix:'',seen:[],history:[]},
 ip:{auto:false,ip:'10.4.20.11',mask:'255.255.255.0',gw:'10.4.20.1',dns:server},
 sw:{port:23,ports:Array.from({length:35},(_,i)=>i===22?20:i<10?10:i<20?20:30)},
 wire:{line:0,stage:[0,0,0],answer:['','','']},
 watch:{interval:0,seen:[0],peak:'',next:''},trace:{filter:'Todos',detail:0,seen:[],delay:'',transport:''},
 fw:{order:[[1,true],[2,false],[0,true]]},
 incident:{sort:false,kind:'',contain:'',recover:''},qa:{profile:0,results:[]}
}
export function fresh(id){
 return {tool:structuredClone(toolState[id]),notes:blank(),impact:'',urgent:'',triage:false,
  started:false,elapsed:0,hints:0,attempts:0,diag:false,valid:false,done:false,result:'',feedback:''}
}
export function duration(ms){
 const sec=Math.floor(ms/1000)
 return [Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(pad).join(':')
}
// O intervalo pertence sempre ao chamado anterior, mesmo após trocar de tela.
export function createTimer(now=()=>performance.now()){
 let active=null,start=0
 return next=>{
  const end=now()
  if(active)active.elapsed+=Math.max(0,Math.floor(end)-Math.floor(start))
  active=next?.started&&!next.done?next:null
  start=end
 }
}
export const status=s=>s.done?'Encerrado':s.valid?'Validado':s.started?'Em andamento':'Aberto'
export const points=s=>20*Number(s.diag)+50*Number(s.valid)+30*Number(s.done)
export function change(s){
 s.diag=s.valid=s.done=false
 s.result=''
 s.feedback='Alteração aplicada. Execute a validação novamente.'
}
export function assess(c,s){
 s.triage=s.impact===String(c.impact)&&s.urgent===String(c.urgent)
 if(!s.triage)s.done=false
 s.feedback=s.triage?'Triagem correta. P'+priority(c)+' • prazo simulado de '+sla(c)+' h a partir das 09h00.':
 'Revise '+(s.impact!==String(c.impact)?'a abrangência do problema. Conte os afetados.':'a urgência. Verifique se há alternativa de trabalho.')
}
export function close(s){
 const missing=['hyp','evidence','end'].filter(k=>!meaningful(s.notes[k]))
 if(!s.triage||!s.valid||missing.length){
  s.feedback='Antes de encerrar, '+[!s.triage?'confirme a triagem':'',!s.valid?'valide a missão':'',...missing.map(k=>'descreva '+fields[k].toLowerCase()+' (mínimo 8 caracteres)')].filter(Boolean).join(', ')+'.'
  return
 }
 s.done=true
 s.feedback='Chamado encerrado. O parecer pode ser complementado e exportado.'
}
export const meaningful=x=>x.trim().length>=8&&/[a-zÀ-ú]{3}/i.test(x)
export function milestones(s){
 const recorded=['hyp','evidence','end'].every(k=>meaningful(s.notes[k]))
 const steps=[
  ['Triagem',s.triage,'Classifique o impacto e a urgência e confirme a triagem.'],
  ['Diagnóstico',s.diag,'Investigue as evidências e teste sua hipótese na simulação.'],
  ['Validação',s.valid,'Confira o resultado dos testes e valide a solução.'],
  ['Registro',recorded,'Preencha a análise, as evidências e a conclusão.'],
  ['Encerramento',s.done,'Clique em Encerrar chamado para concluir.']
 ]
 const count=steps.filter(([,ok])=>ok).length
 const next=steps.find(([,ok])=>!ok)?.[2]
 return {steps,count,percent:Math.round(count*100/steps.length),next}
}
export function terminal(id,t,input){
 const vlan={srv:20,dns:10,route:30}[id], base='10.4.'+vlan+'.', router=base+1
 const addr=base+(id==='dns'?12:11)
 const route=id!=='route'||t.fix==='gw', online=id!=='srv'||t.fix==='nic'
 const dns=id!=='dns'||t.fix==='dns', reachable=online&&route
 const cmd=input.trim().toLowerCase().replace(/\s+/g,' ')
 const [op,arg]=cmd.split(' ')
 const allowed=['ping','tracert','nslookup'].includes(op)&&[host,server,router].includes(arg)&&cmd===op+' '+arg
 const mark=key=>{if(!t.seen.includes(key))t.seen.push(key)}
 if(cmd==='help')return 'ipconfig • configuração local\nping • resposta ICMP\ntracert • saltos da rota\nnslookup • consulta DNS\nAlvos: '+[host,server,router].join(' | ')
 if(cmd==='ipconfig'){
  mark('config')
  return 'IPv4 '+addr+' /24 • Gateway '+(route?router:base+254)+' • DNS '+(dns?server:'10.4.10.99')
 }
 if(!allowed)return 'Entrada recusada. Use help para consultar comandos e alvos do cenário.'
 if(op==='nslookup'){
  if(arg===host)mark('name')
  return !dns||!reachable?'Consulta DNS sem resposta.':arg===router?'Sem registro reverso.':host+' ↔ '+server
 }
 if(arg===host&&(!dns||!reachable))return 'Nome não resolvido. Compare com o IP.'
 const local=arg===router
 if(!local&&arg===server)mark('ip')
 if(op==='tracert')return local?'1  '+router:'1  '+(route?router:'* sem resposta')+'\n2  '+(reachable?server:'* tempo excedido')
 return local||reachable?'Resposta de '+(local?router:server)+' • 2 ms':'Sem resposta ICMP. Verifique rota e interface antes de concluir a causa.'
}
export function ipErrors(t,devices){
 const errs=[]
 if(!/^10\.4\.20\.([1-9]|[1-9]\d|1\d\d|2[0-4]\d|25[0-4])$/.test(t.ip))errs.push('IP fora dos hosts de 10.4.20.0/24')
 else if(t.ip==='10.4.20.1'||devices.some(d=>d.name!=='FIN-02'&&d.ip===t.ip))errs.push('IP duplicado no inventário')
 else if(t.ip!=='10.4.20.12')errs.push('Endereço diferente da reserva de FIN-02')
 if(t.mask!=='255.255.255.0')errs.push('Máscara incompatível com /24')
 if(t.gw!=='10.4.20.1')errs.push('Gateway incorreto para o setor')
 if(t.dns!==server)errs.push('Resolvedor fora do plano')
 return errs
}
export function validate(c,s,m){
 const {id}=c,t=s.tool
 let ok=false, diag=false, report=''
 s.attempts++
 if(c.term){
  diag=['config','name','ip'].every(k=>t.seen.includes(k))
  const expected={srv:'nic',dns:'dns',route:'gw'}[id]
  ok=diag&&t.fix===expected
  report=(!diag?'Investigue primeiro com ipconfig, nslookup e ping ou tracert pelo IP do servidor. ':
   t.fix!==expected?'Intervenção insuficiente. Compare adaptador, rota e DNS. ':'')+
   (t.fix===expected?'Portal e DNS acessíveis. '+({srv:'A interface restaurada voltou a responder.',dns:'O resolvedor correto traduziu o nome.',route:'O gateway correto encaminhou o tráfego.'}[id]):'O portal ainda falha pelo nome.')
 }else if(id==='ip'){
  const errs=ipErrors(t,m.devices)
  diag=ok=!errs.length
  const net=errs.every(e=>e.startsWith('Resolvedor')||e.startsWith('Endereço'))
  report=[...errs,'Gateway e portal por IP '+(net?'acessíveis':'sem validação de conectividade'),'DNS '+(net&&t.dns===server?'resolvido':'não validado')].join(' • ')
 }else if(id==='sw'){
  const bad=t.ports.flatMap((v,i)=>v===m.devices[i].vlan?[]:[i+1])
  diag=t.ports[22]===30
  ok=!bad.length
  report='Gateway do Comercial em P23 '+(diag?'acessível':'inacessível')+' • '+(ok?'35 acessos corretos e setores isolados.': 'Revise ativação e isolamento em P'+bad.join(', P')+'.')+
   (t.ports.some((v,i)=>v&&v!==m.devices[i].vlan)?' Há estação com acesso ao segmento de outro setor.':' Nenhuma porta de estação em VLAN de outro setor.')
 }else if(id==='wire'){
  diag=t.stage.every(v=>v>=2)
  ok=t.stage.every(v=>v===3)
  report=ok?'Continuidade confirmada nos três cabos. A certificação de desempenho exige outros ensaios.':'Complete medição, classificação, troca e reteste em cada ponto.'
 }else if(id==='watch'){
  diag=t.seen.length===2&&t.peak==='2'
  ok=diag&&t.next==='1'
  report=!diag?'Compare os dois intervalos e identifique a mudança simultânea dos indicadores.':!ok?'Correlação não prova ataque. Escolha uma verificação antes de atribuir causa.':'A ocupação chegou a 99% junto da perda e da latência. Investigue tarefas concorrentes.'
 }else if(id==='trace'){
  const compared=t.seen.includes('DNS')&&t.seen.includes('TCP')
  diag=compared&&t.delay==='dns'
  ok=diag&&t.transport==='udp'
  if(!compared)report='Aplique os filtros DNS e TCP e compare as diferenças de tempo.'
  else if(!diag)report='Compare a duração de cada etapa. Conte desde a primeira pergunta, mesmo quando houver repetição.'
  else if(!ok)report='Observe o transporte da pergunta no detalhe de DNS.'
  else report='O DNS sobre UDP levou 1,020 s com repetição. O estabelecimento TCP levou 5 ms.'
 }else if(id==='fw'){
  const checks=flows.map((f,i)=>decide(t.order,i)[0]===policy[i])
  diag=checks[0]&&checks[1]
  ok=checks.every(Boolean)
  report=ok?'Exceções específicas preservadas. Demais fluxos bloqueados.':'Divergência nos fluxos '+checks.flatMap((v,i)=>v?[]:[i+1]).join(', ')+'. Confira a primeira regra aplicável.'
 }else if(id==='incident'){
  diag=t.sort&&t.kind==='2'
  ok=diag&&t.contain==='1'&&t.recover==='2'&&meaningful(s.notes.hyp)&&meaningful(s.notes.evidence)
  report=!diag?'Ordene os eventos. Considere o horário da sessão e os limites da evidência.':!ok?'Preserve registros, reduza a exposição e planeje uma volta segura. Registre hipótese e evidências na triagem.':'Suspeita fundamentada. Preserve a linha do tempo e monitore a recuperação. Autoria não comprovada.'
 }else if(id==='qa'){
  const [,gw,ms,seg,web]=profiles[t.profile]
  t.results=[gw,gw&&ms<=30,seg,web]
  diag=ok=t.profile>0&&t.results.every(Boolean)
  report=ok?'Mudança aprovada nos quatro critérios.':'Aceite bloqueado. Revise os critérios reprovados e aplique outro perfil.'
 }
 s.diag=diag
 s.valid=ok
 if(!ok)s.done=false
 s.feedback=s.result=report
}
export function testCable(s,replace){
 const t=s.tool,i=t.line,n=t.stage[i]
 if(replace){
  if(n!==1||t.answer[i]!==paired[i]){
   s.attempts++
   s.feedback=n===1?'Classificação incompatível com o mapa. Revise os contatos.':'Meça o cabo original antes da troca.'
   return
  }
  t.stage[i]=2
  change(s)
  s.feedback='Cabo CAT6 substituído. Meça novamente.'
 }else{
  t.stage[i]=n>=2?3:1
  s.feedback=n>=2?'Continuidade normal.':'Medição concluída. Compare as extremidades.'
 }
}
