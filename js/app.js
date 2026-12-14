import {status,points,model,fresh,change,assess,validate,testCable,close,terminal,fields,meaningful,ticket,server,createTimer,milestones} from './domain.js'
import {initial,load,save,markdown,fullName,profileKey,readSession,setSession} from './store.js'
import {nav,bar,list,home,inventory,help,doc,mission,login,progress,btn,icon} from './ui.js'
import {reportPDF} from './report.js'
const $=selector=>document.querySelector(selector)
const main=$('main'),sidebar=$('aside'),warning=$('#warning')
const storage=()=>window.localStorage
const session=()=>window.sessionStorage
let m,state,page,c,s,filter='Todos',student='',profile=''
const timer=createTimer()
const dialog=$('#popup')
function popup(title,message,kind='warning'){
 const offer=kind==='pdf'
 dialog.dataset.kind=kind
 $('#popupIcon').innerHTML=icon(offer?'doc':kind)
 $('#popupContext').textContent=c&&(page===c.id||page==='doc')?ticket(c)+' · '+c.lab:'WePurple Lab'
 $('#popupTitle').textContent=title
 $('#popupText').textContent=message
 const meter=$('#popupProgress')
 meter.replaceChildren()
 if(c&&page===c.id&&kind==='check'){
  meter.innerHTML=progress(c,s,true)
  const next=document.createElement('small')
  next.textContent=milestones(s).next||'Todas as etapas foram concluídas.'
  meter.append(next)
 }
 $('#popupActions').innerHTML=offer?
  btn('dismiss','Agora não')+btn('pdf','Baixar relatório PDF','','primary'):
  btn('dismiss','Entendi','','primary')
 if(!dialog.open)dialog.showModal()
 $('#popupActions .primary').focus()
}
$('#popupX').addEventListener('click',()=>dialog.close())
dialog.addEventListener('close',()=>{
 if(!dialog.open)$('#popupActions').replaceChildren()
})
async function init(){
 m=model(await (await fetch('./data/lab.json')).json())
 window.addEventListener('hashchange',route)
 document.addEventListener('visibilitychange',()=>persist())
 window.addEventListener('pagehide',()=>persist(true))
 window.addEventListener('pageshow',e=>{
  if(e.persisted)location.reload()
 })
 setInterval(()=>{if(state&&page===c?.id&&!s.done&&!document.hidden)persist()},10000)
 const name=readSession(session)
 if(name)await openProfile(name)
 else showLogin()
}
function showLogin(){
 state=c=s=null
 student=profile=page=''
 filter='Todos'
 document.body.classList.add('signed-out')
 document.title='Entrar · WePurple Lab'
 sidebar.classList.remove('visible')
 sidebar.textContent=$('#bar').textContent=warning.textContent=''
 main.innerHTML=login()
 $('#student').focus()
}
async function enter(){
 const name=fullName($('#student').value)
 if(!name){
  $('#nameError').textContent='Informe seu nome e sobrenome, sem números.'
  $('#student').focus()
  popup('Confira seu nome',$('#nameError').textContent)
  return
 }
 if($('#login button').disabled)return
 $('#login button').disabled=true
 await openProfile(name)
}
async function openProfile(name){
 try{profile=await profileKey(name)}catch{profile=''}
 student=name
 const [stored,message]=profile?load(m,storage,profile):[initial(m),'Use HTTPS ou localhost para guardar o progresso.']
 state=stored
 warning.textContent=message
 if(!setSession(session,name)&&!message)warning.textContent='Não foi possível manter a sessão nesta aba. Ao atualizar, informe o nome novamente.'
 document.body.classList.remove('signed-out')
 route()
 if(warning.textContent&&!dialog.open)popup('Aviso de armazenamento',warning.textContent)
 else if(page===c.id&&s.feedback.startsWith('A correção da WP-1041 mudou'))popup('Valide novamente',s.feedback)
}
function persist(pause=false){
 if(!state)return
 timer(!pause&&!document.hidden&&page===c?.id?s:null)
 if(!profile||!save(state,storage,profile)){
  const message='Progresso apenas em memória. Baixe os relatórios antes de sair.'
  if(warning.textContent!==message&&!pause&&!document.hidden&&!dialog.open)popup('Aviso de armazenamento',message)
  warning.textContent=message
 }
}
function route(){
 if(!state)return
 dialog.close()
 page=location.hash.slice(1)||'home'
 const selected=m.cases.find(o=>o.id===page)
 if(selected){
  state.last=page
  state.items[page].started=true
 }else if(!['list','home','help','inventory','doc'].includes(page))page='home'
 c=selected||m.cases.find(o=>o.id===state.last)
 s=state.items[c.id]
 persist()
 sidebar.classList.remove('visible')
 render()
 main.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function render(){
 const active=document.activeElement
 const selector=['action','field','note','ip'].find(k=>active?.dataset[k])
 const restore=selector&&main.contains(active)?main.querySelectorAll('[data-'+selector+'="'+active.dataset[selector]+'"]'):null
 const index=restore?[...restore].indexOf(active):-1
 const pages={
  home:['Visão geral',()=>home(m,state,student)],list:['Chamados',()=>list(m,state,filter)],
  inventory:['Inventário',()=>inventory(m)],help:['Guia',help],doc:['Parecer técnico',()=>doc(m,c,s,student)]
 }
 const [label,body]=pages[page]||[c.lab,()=>mission(m,c,s,student)]
 document.title=label+' · WePurple Lab'
 sidebar.innerHTML=nav(m,state,page,student)
 $('#bar').innerHTML=bar(label)
 main.innerHTML=body()
 for(const e of main.querySelectorAll('[data-note]'))e.value=s.notes[e.dataset.note]
 for(const e of main.querySelectorAll('[data-ip]'))e.value=s.tool[e.dataset.ip]
 if($('#history')){
  $('#history').textContent=s.tool.history.join('\n')||'Terminal simulado • '+ticket(c)
  $('#history').scrollTop=$('#history').scrollHeight
 }
 if(index>=0)main.querySelectorAll('[data-'+selector+'="'+active.dataset[selector]+'"]')[index]?.focus({preventScroll:true})
}
function refresh(){
 persist()
 render()
}
function feedback(title,kind){
 refresh()
 popup(title,s.feedback,kind)
}
main.addEventListener('input',({target:e})=>{
 const {note,ip}=e.dataset
 const wasDone=s?.done
 if(note){
  s.notes[note]=e.value.slice(0,1500)
  if(['hyp','end','evidence'].includes(note)&&!meaningful(s.notes[note])){
   s.done=false
   if(c.id==='incident'&&note!=='end'&&s.valid)change(s)
   else if(s.feedback.startsWith('Chamado encerrado'))s.feedback='Complete novamente o registro para encerrar.'
  }
  persist()
 }else if(ip&&!s.tool.auto){
  e.value=e.value.replace(/[^0-9.]/g,'').slice(0,15)
  s.tool[ip]=e.value
  change(s)
  persist()
 }
 if((ip||note)&&$('#missionProgress')&&$('#missionProgress progress').value!==milestones(s).percent)
  $('#missionProgress').innerHTML=progress(c,s)
 if((ip||note)&&!s.done&&$('#pdfAction'))$('#pdfAction').textContent=''
 if(wasDone&&!s.done)e.dataset.reopened='true'
})
main.addEventListener('change',({target:e})=>{
 const {field:k,ip,note}=e.dataset
 if(ip||note){
  // Keep the clicked control mounted while a text field loses focus.
  if($('#feedback')){
   $('#feedback').textContent=s.feedback
   $('#subtitle').textContent=[ticket(c),c.lab,status(s),points(s)+' XP'].join(' · ')
   $('[data-action="close"]').textContent=s.done?'Encerrado ✓':'Encerrar chamado'
  }
  if($('#docResult'))$('#docResult').textContent='Validação simulada • '+(s.result||'Sem teste vigente')
  if(!s.valid)main.querySelector('.result')?.remove()
  if(e.dataset.reopened){
   delete e.dataset.reopened
   popup('Chamado reaberto','Revise a alteração e confira as etapas pendentes antes de encerrar novamente.')
  }
  return
 }
 if(!k)return
 const t=s.tool,v=e.value,wasDone=s.done
 if(k==='filterList')filter=v
 else if(k==='document'){
  state.last=m.cases[e.selectedIndex].id
  c=m.cases[e.selectedIndex]
  s=state.items[c.id]
 }else if(k==='impact'||k==='urgent'){
  s[k]=v?String(+v-1):''
  s.triage=s.done=false
  s.feedback='Confirme a nova classificação.'
 }else if(k==='filter'){
  t.filter=v
  if(!t.seen.includes(v))t.seen.push(v)
  t.detail=m.packets.findIndex(([,p])=>v==='Todos'||v===p||v==='UDP'&&p==='DNS')
 }else if(k==='answer')t.answer[t.line]=v
 else{
  t[k]=v
  change(s)
 }
 refresh()
 if(wasDone&&!s.done&&k!=='document')popup('Chamado reaberto',s.feedback)
})
main.addEventListener('submit',e=>{
 e.preventDefault()
 if(e.target.id==='login'){void enter();return}
 if(e.target.id!=='console')return
 const cmd=$('#command').value.slice(0,100),t=s.tool
 const output=terminal(c.id,t,cmd)
 t.history.push('WP > '+(output.startsWith('Entrada recusada')?'[entrada inválida]':cmd)+'\n'+output)
 t.history=t.history.slice(-24)
 refresh()
 $('#command').focus()
 if(output.startsWith('Entrada recusada'))popup('Confira o comando',output)
})
function download(){
 const missing=Object.keys(fields).filter(k=>!meaningful(s.notes[k]))
 if(missing.length){
  $('#docFeedback').textContent='Complete os campos • '+missing.map(k=>fields[k]).join(', ')
  popup('Parecer incompleto',$('#docFeedback').textContent)
  return
 }
 downloadFile(new Blob([markdown(c,s,student)],{type:'text/markdown;charset=utf-8'}),'-parecer.md')
 $('#docFeedback').textContent='Arquivo preparado para download local.'
 popup('Parecer pronto',$('#docFeedback').textContent,'check')
}
function downloadFile(blob,suffix){
 const a=document.createElement('a')
 a.download=ticket(c)+suffix
 a.href=URL.createObjectURL(blob)
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
document.addEventListener('click',e=>{
 if(e.target.closest('a'))sidebar.classList.remove('visible')
 if(e.target.closest('.skip')){e.preventDefault();main.focus();return}
 const button=e.target.closest('button[data-action]')
 if(button?.dataset.action==='dismiss'){dialog.close();return}
 if(!state||!button||button.disabled)return
 const {action:a,value:v}=button.dataset,n=Number(v),t=s.tool,wasDone=s.done
 switch(a){
  case 'queue':
   filter=v
   render()
   return
  case 'logout':
   persist(true)
   setSession(session,'')
   history.replaceState(null,'',location.pathname+location.search)
   showLogin()
   return
  case 'pdf':{
   if(!s.done)return
   const notice=$('#docFeedback')||$('#feedback')
   try{
    downloadFile(reportPDF(c,s,student),'-relatorio.pdf')
    dialog.close()
    notice.textContent='Relatório PDF preparado para download local.'
   }catch{
    notice.textContent='Não foi possível gerar o PDF. Tente novamente neste navegador.'
    popup('Falha no download',notice.textContent)
   }
   return
  }
  case 'menu':
   if(sidebar.classList.toggle('visible'))sidebar.querySelector('button').focus()
   else $('#bar button').focus()
   return
  case 'resetAll':
   if(confirm('Apagar o progresso e os pareceres deste perfil?')){
    state=initial(m)
    filter='Todos'
    persist()
    location.hash='home'
   }
   return
  case 'reset':
   if(confirm('Reiniciar esta missão e apagar seu parecer?')){
    state.items[c.id]=fresh(c.id)
    route()
   }
   return
  case 'download':return download()
  case 'assess':
   assess(c,s)
   return feedback(s.triage?'Triagem confirmada':'Revise a triagem',s.triage?'check':'warning')
  case 'close':
   close(s)
   if(!s.done)return feedback('Ainda falta concluir etapas')
   refresh()
   return popup('Chamado encerrado',points(s)+' XP · Seu relatório está pronto. Você também pode baixá-lo depois na missão ou em Parecer técnico.','pdf')
  case 'validate':
   validate(c,s,m)
   return feedback(s.valid?'Missão validada':'Revise a missão',s.valid?'check':'warning')
  case 'hint':
   if(!s.attempts)s.feedback='Tente validar uma hipótese antes de pedir uma pista.'
   else s.feedback=c.hints[(s.hints=Math.min(2,s.hints+1))-1]
   return s.attempts?feedback('Pista '+s.hints+' de 2','hint'):feedback('Pista ainda bloqueada')
  case 'fix':
   if(!['ip','name','config'].every(k=>t.seen.includes(k))){
    s.feedback='Investigue antes de intervir. Verifique configuração, consulta de nome e alcance pelo IP do servidor.'
    return feedback('Investigue antes de intervir')
   }
   t.fix=v
   t.history.push('── '+button.textContent+' • repita os testes para comparar ──')
   t.history=t.history.slice(-24)
   change(s)
   break
  case 'auto':
   t.auto=!t.auto
   if(t.auto)Object.assign(t,{ip:'10.4.20.12',gw:'10.4.20.1',mask:'255.255.255.0',dns:server})
   change(s)
   break
  case 'port':t.port=n;break
  case 'vlan':t.ports[t.port-1]=n;change(s);break
  case 'line':t.line=n;break
  case 'measure':testCable(s,false);return feedback('Resultado da medição','check')
  case 'replace':{
   const stage=t.stage[t.line]
   testCable(s,true)
   return stage===t.stage[t.line]?feedback('Revise a substituição'):feedback('Cabo substituído','check')
  }
  case 'interval':t.interval=n;if(!t.seen.includes(n))t.seen.push(n);break
  case 'packet':t.detail=n;break
  case 'toggle':t.order[n][1]=!t.order[n][1];change(s);break
  case 'up':case 'down':t.order.splice(n+(a==='up'?-1:1),0,...t.order.splice(n,1));change(s);break
  case 'sort':t.sort=true;break
  case 'profile':t.profile=n;t.results=[];change(s);break
 }
 refresh()
 if(wasDone&&!s.done)popup('Chamado reaberto',s.feedback)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&sidebar.classList.contains('visible')){
  sidebar.classList.remove('visible')
  $('#bar button').focus()
 }
})
init().catch(error=>{main.textContent='Não foi possível iniciar. Abra por HTTP estático e confira os arquivos locais.';console.error(error)})
