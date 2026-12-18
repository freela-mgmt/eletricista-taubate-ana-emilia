'use client'
import {useState,useRef,useEffect} from 'react'
import gsap from 'gsap'
const base='/eletricista-taubate-ana-emilia/'
const tel='tel:+5512992041351'
const wa='https://wa.me/5512992041351'
const subjects=[['Iluminação','luzes','Luminárias pendentes','Qual ambiente você quer iluminar?'],['Quadro elétrico','quadro','Detalhe de um quadro elétrico','O que você percebeu e quando começou?'],['Instalação elétrica','tecnico','Profissional diante de um painel','O que você pretende instalar?']]
const faq=[
 ['O atendimento é 24 horas?','A ficha no Google Maps indica 24 horas. Ligue para saber se há disponibilidade agora e confirmar o horário de chegada.'],
 ['Como saber o valor da visita?','Informe o bairro e explique o que precisa. Pergunte sobre o custo da visita, a mão de obra e os materiais antes de agendar.'],
 ['Posso mandar uma foto?','Sim. Se já tiver uma foto do ambiente, você pode anexá-la na conversa do WhatsApp.'],
 ['Enviar o pedido garante o horário?','O horário escolhido é uma preferência. Aguarde a confirmação do eletricista antes de considerar a visita agendada.']
]
function Movie({name}){
 const video=useRef(null),manual=useRef(false)
 const [play,set]=useState(false)
 useEffect(()=>{
  const v=video.current,m=matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false
  manual.current=m.matches
  const update=()=>visible&&!manual.current?v.play().catch(()=>set(false)):v.pause()
  const onChange=()=>{manual.current=m.matches;update()}
  const obs=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
  obs.observe(v)
  m.addEventListener('change',onChange)
  return ()=>{obs.disconnect();m.removeEventListener('change',onChange);v.pause()}
 },[])
 function toggle(){const v=video.current;manual.current=!v.paused;v.paused?v.play().catch(()=>set(false)):v.pause()}
 return <><video ref={video} preload="none" playsInline muted loop aria-hidden="true" src={base+name+'.mp4'} poster={base+name+'.webp'} onPlaying={()=>set(true)} onPause={()=>set(false)}/>
 <button type="button" className="play" onClick={toggle} aria-label={(play?'Pausar':'Retomar')+' vídeo de '+(name==='luz'?'lâmpada':'filamento')}><svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d={play?'M3 2h3v12H3zM10 2h3v12h-3z':'M3 1l11 7L3 15z'}/></svg></button></>
}
function Brand(){return <a className="brand" href="#inicio"><img width="36" height="36" alt="" src={base+'icon.svg'}/>Taubaté<span>.</span></a>}
function Contact({subject,select}){
 const [town,edit]=useState(''),[time,pick]=useState(''),[text,type]=useState('')
 const msg=['Olá! Gostaria de consultar um serviço elétrico em Taubaté.',subject&&'Assunto: '+subject,town.trim()&&'Bairro: '+town.trim(),time&&'Horário de preferência: '+time,text.trim(),'Pode me informar a disponibilidade e o valor da visita?'].filter(Boolean).join('\n')
 return <section id="contato" className="pad grid2 bg-electric text-white">
 <div><div className="kicker">06 / Contato</div><h2>Fale com o eletricista.</h2>
 <p>Prefere ligar?</p><a className="telephone" href={tel}>(12) 99204-1351</a></div>
 <div className="fields grid gap-6">
 <label>Assunto<select value={subject} onChange={e=>select(e.target.value)}>{['',...subjects.map(x=>x[0]),'Outro'].map(t=><option key={t} value={t}>{t||'Escolha o assunto'}</option>)}</select></label>
 <label>Bairro<input value={town} onChange={e=>edit(e.target.value)} maxLength={80} placeholder="Onde será o atendimento?"/></label>
 <label>Melhor horário para uma visita<select value={time} onChange={e=>pick(e.target.value)}>{['','Manhã','Tarde','Noite'].map(t=><option key={t} value={t}>{t||'A combinar'}</option>)}</select></label>
 <label>O que você precisa?<textarea maxLength={500} rows="3" value={text} onChange={e=>type(e.target.value)} placeholder="Ex. Quero trocar a luminária da sala."/></label>
 <a className="pill orange" href={wa+'?text='+encodeURIComponent(msg)}>Continuar no WhatsApp <span>↗</span></a>
 <p className="text-sm">Você pode revisar a mensagem antes de enviar. Combine o horário diretamente com o profissional.</p>
 </div></section>
}
export default function Home(){
 const [subject,select]=useState('')
 useEffect(()=>{const mm=gsap.matchMedia()
 mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.from('h1',{opacity:0,y:16,duration:.6,ease:'power2.out'})})
 return ()=>mm.revert()},[])
 return <main>
 <section id="inicio">
 <Movie name="luz"/>
 <nav><Brand/><div className="hidden md:flex gap-8"><a href="#assuntos">Assuntos</a><a href="#regiao">Localização</a><a href="#duvidas">Dúvidas</a></div><a href="#contato" className="pill">WhatsApp <span>↗</span></a></nav>
 <h1>Eletricista <span>Taubaté</span></h1>
 <div className="meta"><span>● &nbsp; Taubaté, SP</span><span>Jardim Ana Emília</span></div>
 <div className="call"><p>Precisa de um<br/>eletricista?</p><a href={tel} className="pill orange">Ligar (12) 99204-1351 <span>↗</span></a></div>
 <a className="scroll" href="#atendimento">Role para ver mais ↓</a>
 </section>
 <section id="atendimento" className="pad grid2">
 <div className="story"><div className="kicker">01 / Atendimento</div><h2>Da luz que apagou à que você quer instalar.</h2><p>Conte o que está acontecendo ou descreva a mudança que você planejou. Um primeiro contato ajuda a definir o próximo passo.</p>
 <a className="under" href="#assuntos">Escolher assunto ↓</a></div>
 <div className="film"><Movie name="brilho"/></div>
 </section>
 <section id="assuntos" className="pad bg-white">
 <div className="kicker">02 / Motivo do contato</div><h2>Sobre o que quer falar?</h2>
 <div className="choices">{subjects.map(([title,img,alt,q],i)=><a key={title} href="#contato" onClick={()=>select(title)}>
 <img loading="lazy" src={base+img+'.webp'} alt={alt}/><div><h3>{title}</h3><p>{q}</p></div><span aria-hidden="true">↘</span></a>)}</div>
 <p className="mt-6 text-sm">Imagens ilustrativas. Selecione um assunto para consultar a disponibilidade.</p>
 </section>
 <section id="regiao" className="grid2">
 <img loading="lazy" className="place" src={base+'pendente.webp'} alt="Luminária acesa junto a uma janela ao entardecer"/>
 <div className="pad"><div className="kicker">03 / Localização</div><h2>Jardim Ana Emília.</h2>
 <p>Rua Antônio Marcondes Vieira<br/>Taubaté, SP · 12070-310</p><a className="under" href="https://www.google.com/maps/search/?api=1&query=-23.018593,-45.5389849">Abrir no Google Maps ↗</a>
 <p className="mt-10">O Google Maps indica atendimento 24 horas. Ligue para confirmar a disponibilidade no seu bairro.</p></div>
 </section>
 <section id="pedido" className="pad bg-night text-white">
 <div className="kicker">04 / Seu pedido</div><h2>O que informar?</h2>
 <div className="steps">{[['O local','Diga o bairro e se o imóvel é uma casa, apartamento ou comércio.'],['O motivo','Explique o que mudou ou o que gostaria de instalar.'],['O horário','Indique o melhor período para receber o profissional.']].map(([t,p],i)=><div key={t}><span>0{i+1}</span><h3>{t}</h3><p>{p}</p></div>)}</div>
 </section>
 <section id="duvidas" className="pad grid2 bg-white"><div><div className="kicker">05 / Antes da visita</div><h2>Dúvidas</h2><img loading="lazy" className="detail" src={base+'filamento.webp'} alt="Filamento de lâmpada em detalhe"/></div>
 <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p className="pb-7">{a}</p></details>)}</div></section>
 <Contact subject={subject} select={select}/>
 <footer><Brand/><p>Prévia independente · Imagens ilustrativas</p><a href="#inicio">Voltar ao topo ↑</a></footer>
 </main>
}
