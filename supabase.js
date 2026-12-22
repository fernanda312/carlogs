const SB='https://ebinlqzyeisityniwjwd.supabase.co';
const KEY='sb_publishable_g-R4BDd6LBR1qf9T7-tVEQ_hHpawejQ';
const SITE='carlogs';
function headers(){return {'apikey':KEY,'Authorization':'Bearer '+(localStorage.sb_token||KEY),'Content-Type':'application/json','Prefer':'return=representation'};}
async function api(path,method,body){method=method||'GET';let r=await fetch(SB+path,{method:method,headers:headers(),body:body?JSON.stringify(body):undefined});let t=await r.text();let j=null;try{j=JSON.parse(t);}catch(e){j=t;}if(!r.ok){throw new Error((j&&(j.message||j.msg||j.error_description))||t||r.status);}return j;}
window.SBAPI=api;
function orderNumber(){return 'CL-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();}
async function saveCustomer(name,email,phone){try{await api('/rest/v1/rpc/upsert_site_customer','POST',{p_site:SITE,p_name:name||'',p_email:email||'',p_phone:phone||''});}catch(e){}}
async function saveOrder(o){let n=orderNumber();await api('/rest/v1/site_orders','POST',{site:SITE,order_number:n,customer_name:o.name||'',email:o.email||'',phone:o.phone||'',payment_method:'M-Pesa',items:o.items||[],total:o.total||0,status:'pendente',notes:o.notes||''});await saveCustomer(o.name,o.email,o.phone);if(o.total>0){try{await api('/rest/v1/site_payments','POST',{site:SITE,order_number:n,provider:'M-Pesa',phone:o.phone||'',amount:o.total,status:'pendente'});}catch(e){}}return n;}
(function(){
let h=new URLSearchParams(location.hash.slice(1));
if(h.get('access_token')){localStorage.sb_token=h.get('access_token');history.replaceState(null,'',location.pathname);}
let hero=document.getElementById('heroImg');
if(hero){let d=document.createElement('div');d.style.cssText='border:1px solid #e2e8f0;border-radius:20px;padding:28px;text-align:left;background:#fff;box-shadow:0 24px 60px rgba(15,23,42,.10)';d.innerHTML='<div style="color:#64748b;font-size:14px">Painel da frota</div><div style="font-size:34px;font-weight:800">12 viaturas ativas</div><div style="color:#64748b">Maputo, Matola e Beira</div><div style="margin-top:18px;color:#64748b;font-size:14px">Combustível este mês</div><div style="font-size:28px;font-weight:800">48.250 MT</div><div style="color:#166534;font-weight:700">Menos 8% do que no mês anterior</div>';hero.replaceWith(d);}
document.querySelectorAll('.avatars img').forEach(function(im,i){let s=document.createElement('span');s.textContent=['CM','AM','JM'][i]||'CL';s.style.cssText='width:44px;height:44px;border-radius:50%;background:#0f172a;color:#fff;display:inline-grid;place-items:center;font-weight:800;border:3px solid #fff;margin-right:-12px';im.replaceWith(s);});
document.querySelectorAll('a').forEach(function(a){let t=a.textContent.trim();if(t.indexOf('Privacidade')>-1){a.href='privacidade.html';a.removeAttribute('data-open');}if(t.indexOf('Termos')>-1){a.href='termos.html';a.removeAttribute('data-open');}});
let wa=document.getElementById('waLink');
if(wa){wa.href='#';wa.onclick=function(e){e.preventDefault();let c=document.getElementById('chatFab');if(c){c.click();}};}
let names=['Grátis','Básico','Plus','Empresa'];
let values=[0,650,780,0];
let currentPlan='';
window.choosePlan=function(i){currentPlan=names[i]||'';document.getElementById('mTitle').textContent='Plano '+currentPlan;document.getElementById('mBody').innerHTML='<label>Nome</label><input id="fNome" placeholder="O seu nome"><label>Telefone / M-Pesa</label><input id="fTel" placeholder="84 000 0000"><label>E-mail da conta</label><input id="fEmail" type="email" placeholder="email@exemplo.com"><label>Palavra-passe</label><input id="fPass" type="password" placeholder="Mínimo 6 caracteres"><button id="fSend" class="btn" style="width:100%;margin-top:14px">Registar</button><div id="fMsg" style="display:none;margin-top:10px"></div>';document.getElementById('fSend').textContent=values[i]?'Registar plano':'Começar grátis';document.getElementById('modal').classList.add('open');};
document.addEventListener('click',async function(e){
if(e.target.id!=='fSend'){return;}
let title=document.getElementById('mTitle').textContent;
if(title.indexOf('Plano')===0){e.preventDefault();e.stopImmediatePropagation();let name=document.getElementById('fNome').value.trim();let tel=document.getElementById('fTel').value.trim();let email=document.getElementById('fEmail').value.trim();let pass=document.getElementById('fPass').value;let msg=document.getElementById('fMsg');msg.style.display='block';msg.textContent='A registar...';try{if(email&&pass){let r=await fetch(SB+'/auth/v1/signup',{method:'POST',headers:headers(),body:JSON.stringify({email:email,password:pass,data:{name:name}})}).then(function(x){return x.json();});if(r.access_token){localStorage.sb_token=r.access_token;localStorage.sb_email=email;}}let price=values[names.indexOf(currentPlan)]||0;let n=await saveOrder({name:name,email:email,phone:tel,total:price,items:[{plan:currentPlan}],notes:'Plano '+currentPlan});msg.textContent='Registado. Pedido '+n+(price?'. Pagamento M-Pesa pendente de confirmação, sem cobrança automática.':'. Confirme o e-mail se for pedido e entre na área do cliente.');}catch(err){msg.textContent='Erro: '+err.message;}}
if(title==='Entrar'){e.preventDefault();e.stopImmediatePropagation();let email=document.getElementById('fEmail').value.trim();let pass=document.getElementById('fPass').value;try{let r=await api('/auth/v1/token?grant_type=password','POST',{email:email,password:pass});localStorage.sb_token=r.access_token;localStorage.sb_email=email;location.href='app.html';}catch(err){alert('E-mail ou palavra-passe incorretos.');}}
},true);
let news=document.getElementById('newsForm');
if(news){news.onsubmit=async function(e){e.preventDefault();e.stopImmediatePropagation();let email=document.getElementById('newsEmail').value.trim();await saveCustomer('Newsletter',email,'');let m=document.getElementById('newsMsg');if(m){m.style.display='block';m.textContent='Subscrição registada para '+email;}};}
let conv=localStorage.cl_conv||('cl-'+Math.random().toString(36).slice(2,10));
localStorage.cl_conv=conv;
document.addEventListener('click',async function(e){
if(e.target.id==='chatSend'){e.preventDefault();e.stopImmediatePropagation();let inp=document.getElementById('chatInput');let v=inp.value.trim();if(!v){return;}inp.value='';await api('/rest/v1/site_chat_messages','POST',{site:SITE,conversation:conv,sender:'cliente',message:v});let log=document.getElementById('chatLog');if(log){let div=document.createElement('div');div.style.cssText='text-align:right;margin:8px 0';div.innerHTML='<span style="background:#0f172a;color:#fff;padding:9px 12px;border-radius:14px;display:inline-block"></span>';div.querySelector('span').textContent=v;log.appendChild(div);log.scrollTop=log.scrollHeight;}}
},true);
})();
