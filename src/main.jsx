
    
  
import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, ArrowRight, Menu, X, Target, Megaphone, Camera, Palette, ChartNoAxesCombined, Mail, Phone, Globe2, Play, Sparkles, MoveUpRight} from 'lucide-react';
import './style.css';

const projects = [
 {name:'Easy Furniture',cat:'Furniture · Performance Marketing',img:'/images/easy-furniture-video.webp',desc:'Product-led creative, on-location video shooting and messaging campaign management.',arDesc:'محتوى إعلاني قائم على عرض المنتج، وتصوير ميداني، وإدارة حملات الرسائل.',tag:'Featured'},
 {name:'Easy Office',cat:'Office Furniture · Campaigns',img:'/images/easy-office.webp',desc:'Office furniture campaigns and back-to-school creative assets.',arDesc:'حملات الأثاث المكتبي وتصميمات إعلانية موسمية.',tag:'Creative'},
 {name:'High Modern Furniture',cat:'Home & Kitchen · Advertising',img:'/images/high-modern.webp',desc:'Kitchen offer campaigns, product creatives and paid advertising.',arDesc:'حملات عروض المطابخ وتصميمات المنتجات والإعلانات المدفوعة.',tag:'Advertising'},
 {name:'DJEEP Paris',cat:'Consumer Products · Creative Campaigns',img:'/images/djeep-campaign.webp',desc:'Promotional campaign concepts and product-focused advertising.',arDesc:'أفكار حملات ترويجية وإعلانات تركز على المنتج.',tag:'Campaign'},
 {name:'Bubbly Waffly',cat:'Food & Beverage · Social Content',img:'/images/bubbly-waffly.webp',desc:'Food visuals and social-first promotional content.',arDesc:'محتوى بصري للأطعمة وحملات ترويجية مناسبة للسوشيال ميديا.',tag:'Content'},
 {name:'Zain Furniture',cat:'Furniture · Product Content',img:'/images/zain-furniture.webp',desc:'Product presentation and furniture advertising.',arDesc:'عرض المنتجات والإعلانات الخاصة بالأثاث.',tag:'Creative'},
 {name:'Chiclet',cat:'Fashion · Product Marketing',img:'/images/chiclet.webp',desc:'Fashion product presentation and collection creatives.',arDesc:'عرض منتجات الموضة وتصميمات المجموعات.',tag:'Fashion'}
];
function App(){
 const [lang,setLang]=useState('en'),[open,setOpen]=useState(false); const ar=lang==='ar';
 const t=(en,ara)=>ar?ara:en;
 const nav=[['about',t('About','نبذة عني')],['expertise',t('Expertise','التخصصات')],['work',t('Selected Work','الأعمال')],['contact',t('Contact','تواصل')]];
 return <div className={ar?'app rtl':'app'} dir={ar?'rtl':'ltr'}>
  <header className="nav wrap"><a className="brand" href="#home">EM<span>.</span></a><nav className={open?'navlinks show':'navlinks'}>{nav.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}</nav><div className="navright"><button className="lang" onClick={()=>setLang(ar?'en':'ar')}><Globe2 size={15}/>{ar?'EN':'عربي'}</button><a className="navcta" href="#contact">{t("Let's talk","لنتحدث")} <ArrowUpRight size={15}/></a><button className="menubtn" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
  <main>
   <section className="hero wrap" id="home"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/>{t('INDEPENDENT DIGITAL MARKETING PROFESSIONAL','متخصص مستقل في التسويق الرقمي')}</div><h1>{t('I turn marketing into','أحوّل التسويق إلى')} <em>{t('measurable growth.','نمو قابل للقياس.')}</em></h1><p className="lead">{t('I help businesses grow through performance marketing, creative direction and data-led digital strategies.','أساعد الشركات على النمو من خلال التسويق بالأداء، والتوجيه الإبداعي، والاستراتيجيات الرقمية المبنية على البيانات.')}</p><div className="actions"><a className="btn primary" href="#work">{t('Explore my work','استكشف أعمالي')} <ArrowUpRight size={17}/></a><a className="btn ghost" href="#contact">{t('Get in touch','تواصل معي')}</a></div><div className="hero-meta"><div><b>9+</b><span>{t('Years of experience','سنوات خبرة')}</span></div><div><b>360°</b><span>{t('Growth perspective','رؤية متكاملة للنمو')}</span></div><div><b>EN / AR</b><span>{t('Biling
    
  
   <section className="marquee"><div>{['STRATEGY','CREATIVITY','PERFORMANCE','GROWTH','STRATEGY','CREATIVITY','PERFORMANCE','GROWTH'].map((x,i)=><span key={i}>{x}<i>✳</i></span>)}</div></section>
   <section className="section wrap about" id="about"><div className="section-label">01 / {t('ABOUT','نبذة عني')}</div><div className="about-grid"><h2>{t('Marketing is more than visibility. It is about moving a business forward.','التسويق مش مجرد ظهور؛ التسويق هو إنك تحرّك البيزنس للأمام.')}</h2><div><p>{t("I'm Eslam Mamdouh, a digital marketing professional with 9+ years of experience working directly with brands. I bring strategy, creative execution and campaign management together to build marketing that serves real business goals.", 'أنا إسلام ممدوح، متخصص في التسويق الرقمي بخبرة تتجاوز 9 سنوات في العمل المباشر مع العلامات التجارية. أجمع بين الاستراتيجية والتنفيذ الإبداعي وإدارة الحملات لبناء تسويق يخدم أهداف البيزنس.')}</p><p>{t('My work spans campaign planning, graphic design, on-location video shooting, creative team supervision and paid advertising optimization.','يشمل عملي تخطيط الحملات، وتصميم الإعلانات، وتصوير الفيديو، والإشراف على فريق المونتاج، وتحسين أداء الإعلانات المدفو
    
  
   <section className="section expertise" id="expertise"><div className="wrap"><div className="section-label">02 / {t('WHAT I DO','ماذا أقدم')}</div><div className="section-head"><h2>{t('One connected approach.','منظومة واحدة متكاملة.')}<br/><em>{t('From strategy to results.','من الاستراتيجية إلى النتائج.')}</em></h2><p>{t('A hands-on approach across the full marketing process, supported by a collaborative creative team.','مشاركة فعلية في مراحل التسويق المختلفة، مدعومة بفريق إبداعي متعاون.')}</p></div><div className="service-grid">{[[Target,'Marketing Strategy','استراتيجية التسويق','Planning, audience understanding and campaign direction.','التخطيط وفهم الجمهور وتحديد اتجاه الحملات.'],[Megaphone,'Media Buying','إدارة الإعلانات','Paid campaign management, testing and optimization.','إدارة الحملات المدفوعة والاختبار وتحسين الأداء.'],[Palette,'Creative Direction & Design','التوجيه الإبداعي والتصميم','Ad concepts, visual direction and graphic design.','أفكار إعلانية وتوجيه بصري وتصميم جراف
    
  
   <section className="section wrap work" id="work"><div className="section-label">03 / {t('SELECTED WORK','نماذج من الأعمال')}</div><div className="section-head"><h2>{t('Selected projects.','مشاريع مختارة.')}<br/><em>{t('Real brands. Real work.','علامات حقيقية. وشغل حقيقي.')}</em></h2><p>{t('A selection of creative and performance marketing work across different industries.','مجموعة مختارة من أعمال التسويق الإبداعي وتسويق الأداء في قطاعات مختلفة.')}</p></div><div className="project-grid">{projects.map((p,i)=><article className="project" key={p.name}><a className="project-image" href="#contact"><img src={p.img} alt={p.name}/><span className="project-index">0{i+1}</span><span className="project-open"><ArrowUpRight/></span></a><div className="project-info"><div><h3>{p.name}</h3><span>{p.cat}</span></div><p>{t(p.desc,p.arDesc)}</p></div></article>)}</div></section>
   <section className="proof"><div className="wrap proof-grid"><div><div className="section-label">04 / {t('CAMPAIGN SNAPSHOT','لقطة من نتائج حملة')}</div><h2>{t('Performance with a purpose.','أداء إعلاني بهدف واضح.')}</h2><p>{t('A documented messaging campaign result from the Meta Ads Manager report provided for this portfolio.','نتيجة موثقة لحملة رسائل من تقرير Meta Ads Manager المقدم لهذا البورتفوليو.')}</p></div><div className="metric-card"><span>{t('Messaging conversations','محادثات مراسلة')}</span><strong>5,243</strong><div className="metric-bottom"><div><b>EGP 1.15</b><small>{t('Cost per result','تكلفة النتيجة')}</small></div><div><b>Easy Furniture</b><small>{t('Campaign: AD table MikA','الحملة: AD table MikA')}</small></div></div><small className="fineprint">{t('Based on the campaign row visible in the supplied Ads Manager screenshot. Results are conversations, not confirmed sales.','وفق صف الحملة الظاهر في لقطة Ads Manager المرسلة. النتائج محادثات وليست مبيعات مؤكدة.')}</small
    
  
   <section className="section wrap contact" id="contact"><div className="section-label">05 / {t('CONTACT','تواصل')}</div><div className="contact-box"><div><h2>{t("Let's build something that grows.",'خلينا نبني حاجة تكبر.')}</h2><p>{t('Have a business to grow or a project in mind? Let’s talk.','عندك بيزنس محتاج ينمو أو مشروع في بالك؟ خلينا نتكلم.')}</p></div><div className="contact-links"><a href="mailto:eslammamdouh1707@gmail.com"><Mail/> eslammamdouh1707@gmail.com <ArrowUpRight/></a><a href="https://wa.me/201110167731" target="_blank" rel="noreferrer"><Phone/> +20 111 016 7731 <ArrowUpRight/></a></div></div></section>
  </main><footer className="footer wrap"><a className="brand" href="#home">EM<span>.</span></a><span>© {new Date().getFullYear()} Eslam Mamdouh. {t('All rights reserved.','جميع الحقوق محفوظة.')}</span><a href="#home">{t('Back to top ↑','للأعلى ↑')}</a></footer>
 </div>
}

createRoot(document.getElementById('root')).render(<App/>);

