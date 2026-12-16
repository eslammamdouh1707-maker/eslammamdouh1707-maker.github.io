
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Menu, X, Target, Megaphone, Camera, Palette,
  ChartNoAxesCombined, Mail, Phone, Globe2, Sparkles, Users,
  TrendingUp, Eye, MessageCircle
} from 'lucide-react';
import './style.css';

const projects = [
  {
    name: 'Easy Furniture',
    cat: 'Furniture · Performance Marketing',
    img: '/images/easy-furniture-video.webp',
    desc: 'Product-led creative, on-location video shooting and messaging campaign management.',
    arDesc: 'محتوى إعلاني قائم على عرض المنتج، وتصوير ميداني، وإدارة حملات الرسائل.',
    tag: 'Featured'
  },
  {
    name: 'Easy Office',
    cat: 'Office Furniture · Campaigns',
    img: '/images/easy-office.webp',
    desc: 'Office furniture campaigns and back-to-school creative assets.',
    arDesc: 'حملات الأثاث المكتبي وتصميمات إعلانية موسمية.',
    tag: 'Creative'
  },
  {
    name: 'High Modern Furniture',
    cat: 'Home & Kitchen · Advertising',
    img: '/images/high-modern.webp',
    desc: 'Kitchen offer campaigns, product creatives and paid advertising.',
    arDesc: 'حملات عروض المطابخ وتصميمات المنتجات والإعلانات المدفوعة.',
    tag: 'Advertising'
  },
  {
    name: 'DJEEP Paris',
    cat: 'Consumer Products · Creative Campaigns',
    img: '/images/djeep-campaign.webp',
    desc: 'Promotional campaign concepts and product-focused advertising.',
    arDesc: 'أفكار حملات ترويجية وإعلانات تركز على المنتج.',
    tag: 'Campaign'
  },
  {
    name: 'Bubbly Waffly',
    cat: 'Food & Beverage · Social Content',
    img: '/images/bubbly-waffly.webp',
    desc: 'Food visuals and social-first promotional content.',
    arDesc: 'محتوى بصري للأطعمة وحملات ترويجية مناسبة للسوشيال ميديا.',
    tag: 'Content'
  },
  {
    name: 'Zain Furniture',
    cat: 'Furniture · Product Content',
    img: '/images/zain-furniture.webp',
    desc: 'Product presentation and furniture advertising.',
    arDesc: 'عرض المنتجات والإعلانات الخاصة بالأثاث.',
    tag: 'Creative'
  },
  {
    name: 'Chiclet',
    cat: 'Fashion · Product Marketing',
    img: '/images/chiclet.webp',
    desc: 'Fashion product presentation and collection creatives.',
    arDesc: 'عرض منتجات الموضة وتصميمات المجموعات.',
    tag: 'Fashion'
  }
];

const services = [
  {
    Icon: Target,
    title: 'Marketing Strategy',
    arTitle: 'استراتيجية التسويق',
    desc: 'Planning, audience understanding and campaign direction.',
    arDesc: 'التخطيط وفهم الجمهور وتحديد اتجاه الحملات.',
    image: '/images/service-strategy.webp'
  },
  {
    Icon: Megaphone,
    title: 'Media Buying',
    arTitle: 'إدارة الإعلانات',
    desc: 'Paid campaign management, testing and optimization.',
    arDesc: 'إدارة الحملات المدفوعة والاختبار وتحسين الأداء.',
    image: '/images/service-media-buying.webp'
  },
  {
    Icon: Palette,
    title: 'Creative Direction & Design',
    arTitle: 'التوجيه الإبداعي والتصميم',
    desc: 'Ad concepts, visual direction and graphic design.',
    arDesc: 'أفكار إعلانية وتوجيه بصري وتصميم جرافيك.',
    image: '/images/service-creative.webp'
  },
  {
    Icon: Camera,
    title: 'Video Production',
    arTitle: 'إنتاج الفيديو',
    desc: 'On-location shooting and product-focused content.',
    arDesc: 'التصوير الميداني وصناعة محتوى يبرز المنتجات.',
    image: '/images/service-video.webp'
  },
  {
    Icon: ChartNoAxesCombined,
    title: 'Performance Analysis',
    arTitle: 'تحليل الأداء',
    desc: 'Reading campaign data and identifying opportunities.',
    arDesc: 'تحليل بيانات الحملات واكتشاف فرص التحسين.',
    image: '/images/service-analysis.webp'
  },
  {
    Icon: Users,
    title: 'Team Collaboration',
    arTitle: 'إدارة الفريق الإبداعي',
    desc: 'Guiding editing and creative delivery with the team.',
    arDesc: 'توجيه فريق المونتاج والإشراف على تسليم المحتوى.',
    image: '/images/service-team.webp'
  }
];

const campaigns = [
  {
    name: 'Easy Furniture — AD table Mika',
    arName: 'إيزي فيرنتشر — حملة AD table Mika',
    result: '5,243',
    cost: 'EGP 1.15',
    spend: 'EGP 6,019.94',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة'
  },
  {
    name: 'Facebook AD Mayo',
    arName: 'حملة مايو على فيسبوك',
    result: '3,302',
    cost: 'EGP 2.28',
    spend: 'EGP 7,524.08',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة'
  },
  {
    name: 'Sales Easy Furniture Insta',
    arName: 'حملة مبيعات إيزي فيرنتشر إنستجرام',
    result: '963',
    cost: 'EGP 3.27',
    spend: 'EGP 3,148.48',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة'
  },
  {
    name: 'Easy Video Ramadan',
    arName: 'حملة فيديو إيزي رمضان',
    result: '970',
    cost: 'EGP 2.06',
    spend: 'EGP 1,998.15',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة'
  },
  {
    name: 'Instagram World 14/6',
    arName: 'حملة Instagram World',
    result: '868',
    cost: 'EGP 2.07',
    spend: 'EGP 1,796.29',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة'
  }
];

function App() {
  const [lang, setLang] = useState('en');
  const [open, setOpen] = useState(false);
  const ar = lang === 'ar';
  const t = (en, ara) => ar ? ara : en;

  const nav = [
    ['about', t('About', 'نبذة عني')],
    ['expertise', t('Expertise', 'التخصصات')],
    ['results', t('Results', 'النتائج')],
    ['work', t('Selected Work', 'الأعمال')],
    ['contact', t('Contact', 'تواصل')]
  ];

  return (
    <div className={ar ? 'app rtl' : 'app'} dir={ar ? 'rtl' : 'ltr'}>
      <header className="nav wrap">
        <a className="brand" href="#home">EM<span>.</span></a>

        <nav className={open ? 'navlinks show' : 'navlinks'}>
          {nav.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="navright">
          <button className="lang" onClick={() => setLang(ar ? 'en' : 'ar')}>
            <Globe2 size={15} />
            {ar ? 'EN' : 'عربي'}
          </button>

          <a className="navcta" href="#contact">
            {t("Let's talk", 'لنتحدث')} <ArrowUpRight size={15} />
          </a>

          <button className="menubtn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              {t('INDEPENDENT DIGITAL MARKETING PROFESSIONAL', 'متخصص مستقل في التسويق الرقمي')}
            </div>

            <h1>
              {t('I turn marketing into', 'أحوّل التسويق إلى')}
              {' '}
              <em>{t('measurable growth.', 'نمو قابل للقياس.')}</em>
            </h1>

            <p className="lead">
              {t(
                'I help businesses grow through performance marketing, creative direction and data-led digital strategies.',
                'أساعد الشركات على النمو من خلال التسويق بالأداء، والتوجيه الإبداعي، والاستراتيجيات الرقمية المبنية على البيانات.'
              )}
            </p>

            <div className="actions">
              <a className="btn primary" href="#work">
                {t('Explore my work', 'استكشف أعمالي')} <ArrowUpRight size={17} />
              </a>
              <a className="btn ghost" href="#contact">
                {t('Get in touch', 'تواصل معي')}
              </a>
            </div>

            <div className="hero-meta">
              <div>
                <b>9+</b>
                <span>{t('Years of experience', 'سنوات خبرة')}</span>
              </div>
              <div>
                <b>315K+</b>
                <span>{t('EGP ad spend managed', 'جنيه إنفاق إعلاني مُدار')}</span>
              </div>
              <div>
                <b>6.8M+</b>
                <span>{t('Impressions', 'مرات ظهور')}</span>
              </div>
              <div>
                <b>2.7M+</b>
                <span>{t('Reach', 'وصول')}</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="portrait-frame">
              <img src="/images/eslam-portrait.png" alt="Eslam Mamdouh" />
            </div>
            <div className="float-card">
              <span className="float-icon"><Sparkles size={17} /></span>
              <div>
                <b>{t('Strategy meets creativity', 'الاستراتيجية تلتقي بالإبداع')}</b>
                <small>{t('From idea to execution', 'من الفكرة إلى التنفيذ')}</small>
              </div>
            </div>
            <div className="vertical-note">ESLAM MAMDOUH · DIGITAL GROWTH</div>
          </div>
        </section>

        <section className="marquee">
          <div>
            {['STRATEGY', 'CREATIVITY', 'PERFORMANCE', 'GROWTH', 'STRATEGY', 'CREATIVITY', 'PERFORMANCE', 'GROWTH'].map((x, i) => (
              <span key={i}>{x}<i>✳</i></span>
            ))}
          </div>
        </section>

        <section className="section wrap about" id="about">
          <div className="section-label">
            01 / {t('ABOUT', 'نبذة عني')}
          </div>

          <div className="about-grid">
            <h2>
              {t(
                'Marketing is more than visibility. It is about moving a business forward.',
                'التسويق مش مجرد ظهور؛ التسويق هو إنك تحرّك البيزنس للأمام.'
              )}
            </h2>

            <div>
              <p>
                {t(
                  "I'm Eslam Mamdouh, a digital marketing professional with 9+ years of experience working directly with brands. I bring strategy, creative execution and campaign management together to build marketing that serves real business goals.",
                  'أنا إسلام ممدوح، متخصص في التسويق الرقمي بخبرة تتجاوز 9 سنوات في العمل المباشر مع العلامات التجارية. أجمع بين الاستراتيجية والتنفيذ الإبداعي وإدارة الحملات لبناء تسويق يخدم أهداف البيزنس.'
                )}
              </p>

              <p>
                {t(
                  'My work spans campaign planning, graphic design, on-location video shooting, creative team supervision and paid advertising optimization.',
                  'يشمل عملي تخطيط الحملات، وتصميم الإعلانات، وتصوير الفيديو، والإشراف على فريق المونتاج، وتحسين أداء الإعلانات المدفوعة.'
                )}
              </p>

              <a className="textlink" href="#expertise">
                {t('Discover my expertise', 'اكتشف تخصصاتي')}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="about-visual">
            <img
              src="/images/about-workspace.webp"
              alt="Eslam Mamdouh digital marketing workspace"
              loading="lazy"
            />

            <div className="about-visual-caption">
              <span>STRATEGY</span>
              <span>CREATIVITY</span>
              <span>PERFORMANCE</span>
            </div>
          </div>
        </section>

        <section className="section expertise" id="expertise">
          <div className="wrap">
            <div className="section-label">02 / {t('WHAT I DO', 'ماذا أقدم')}</div>

            <div className="section-head">
              <h2>
                {t('One connected approach.', 'منظومة واحدة متكاملة.')}
                <br />
                <em>{t('From strategy to results.', 'من الاستراتيجية إلى النتائج.')}</em>
              </h2>

              <p>
                {t(
                  'A hands-on approach across the full marketing process, supported by a collaborative creative team.',
                  'مشاركة فعلية في مراحل التسويق المختلفة، مدعومة بفريق إبداعي متعاون.'
                )}
              </p>
            </div>

            <div className="service-grid service-grid-visual">
              {services.map(({ Icon, title, arTitle, desc, arDesc, image }, i) => (
                <article className="service service-visual" key={title}>
                  <img className="service-photo" src={image} alt="" loading="lazy" />
                  <div className="service-shade" />

                  <div className="service-content">
                    <div className="service-top">
                      <span>0{i + 1}</span>
                      <Icon size={22} />
                    </div>
                    <h3>{t(title, arTitle)}</h3>
                    <p>{t(desc, arDesc)}</p>
                  </div>

                  <ArrowUpRight className="service-arrow" size={19} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap results" id="results">
          <div className="section-label">03 / {t('CAMPAIGN RESULTS', 'نتائج الحملات')}</div>

          <div className="section-head">
            <h2>
              {t('Real campaigns.', 'حملات حقيقية.')}
              <br />
              <em>{t('Measured performance.', 'أداء قابل للقياس.')}</em>
            </h2>

            <p>
              {t(
                'Selected results from the Meta Ads Manager screenshots supplied for this portfolio.',
                'مجموعة مختارة من النتائج الظاهرة في لقطات مدير إعلانات Meta المقدمة لهذا الموقع.'
              )}
            </p>
          </div>

          <div className="account-stats">
            <div className="account-stat">
              <span><TrendingUp size={18} />{t('Total ad spend', 'إجمالي الإنفاق الإعلاني')}</span>
              <strong>EGP 315,839.55</strong>
            </div>

            <div className="account-stat">
              <span><Eye size={18} />{t('Impressions', 'مرات الظهور')}</span>
              <strong>6,878,844</strong>
            </div>

            <div className="account-stat">
              <span><Users size={18} />{t('Reach', 'الوصول')}</span>
              <strong>2,718,990</strong>
            </div>
          </div>

          <div className="campaign-grid">
            {campaigns.map((campaign, i) => (
              <article className="campaign-card" key={campaign.name}>
                <div className="campaign-card-top">
                  <span>0{i + 1}</span>
                  <MessageCircle size={19} />
                </div>

                <h3>{t(campaign.name, campaign.arName)}</h3>
                <strong className="campaign-result">{campaign.result}</strong>
                <span className="campaign-type">{t(campaign.type, campaign.arType)}</span>

                <div className="campaign-details">
                  <div>
                    <b>{campaign.cost}</b>
                    <small>{t('Cost per result', 'تكلفة النتيجة')}</small>
                  </div>
                  <div>
                    <b>{campaign.spend}</b>
                    <small>{t('Amount spent', 'المبلغ المنفق')}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="results-note">
            {t(
              'Figures are transcribed from the supplied Ads Manager screenshots. Messaging results represent conversations, not confirmed purchases or sales.',
              'الأرقام منقولة من لقطات مدير الإعلانات المرسلة. نتائج الرسائل تمثل محادثات وليست عمليات شراء أو مبيعات مؤكدة.'
            )}
          </p>
        </section>

        <section className="section wrap work" id="work">
          <div className="section-label">04 / {t('SELECTED WORK', 'نماذج من الأعمال')}</div>

          <div className="section-head">
            <h2>
              {t('Selected projects.', 'مشاريع مختارة.')}
              <br />
              <em>{t('Real brands. Real work.', 'علامات حقيقية. وشغل حقيقي.')}</em>
            </h2>

            <p>
              {t(
                'A selection of creative and performance marketing work across different industries.',
                'مجموعة مختارة من أعمال التسويق الإبداعي وتسويق الأداء في قطاعات مختلفة.'
              )}
            </p>
          </div>

          <div className="project-grid">
            {projects.map((p, i) => (
              <article className="project" key={p.name}>
                <a className="project-image" href="#contact">
                  <img src={p.img} alt={p.name} loading="lazy" />
                  <span className="project-index">0{i + 1}</span>
                  <span className="project-open"><ArrowUpRight /></span>
                </a>

                <div className="project-info">
                  <div>
                    <h3>{p.name}</h3>
                    <span>{p.cat}</span>
                  </div>
                  <p>{t(p.desc, p.arDesc)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap contact" id="contact">
          <div className="section-label">05 / {t('CONTACT', 'تواصل')}</div>

          <div className="contact-box">
            <div>
              <h2>{t("Let's build something that grows.", 'خلينا نبني حاجة تكبر.')}</h2>
              <p>
                {t(
                  'Have a business to grow or a project in mind? Let’s talk.',
                  'عندك بيزنس محتاج ينمو أو مشروع في بالك؟ خلينا نتكلم.'
                )}
              </p>
            </div>

            <div className="contact-links">
              <a href="mailto:eslammamdouh1707@gmail.com">
                <Mail /> eslammamdouh1707@gmail.com <ArrowUpRight />
              </a>

              <a href="https://wa.me/201110167731" target="_blank" rel="noreferrer">
                <Phone /> +20 111 016 7731 <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#home">EM<span>.</span></a>
        <span>© {new Date().getFullYear()} Eslam Mamdouh. {t('All rights reserved.', 'جميع الحقوق محفوظة.')}</span>
        <a href="#home">{t('Back to top ↑', 'للأعلى ↑')}</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
