
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  Menu,
  X,
  Target,
  Megaphone,
  Camera,
  Palette,
  ChartNoAxesCombined,
  Mail,
  Phone,
  Globe2,
  Sparkles,
  Users,
  TrendingUp,
  Eye
} from 'lucide-react';
import './style.css';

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

// Campaign results: campaign names are intentionally hidden.
const campaigns = [
  {
    result: '5,243',
    cost: 'EGP 1.15',
    spend: 'EGP 6,019.94',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة',
    image: '/images/campaign-01.webp'
  },
  {
    result: '3,302',
    cost: 'EGP 2.28',
    spend: 'EGP 7,524.08',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة',
    image: '/images/campaign-02.webp'
  },
  {
    result: '970',
    cost: 'EGP 2.06',
    spend: 'EGP 1,998.15',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة',
    image: '/images/campaign-03.webp'
  },
  {
    result: '963',
    cost: 'EGP 3.27',
    spend: 'EGP 3,148.48',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة',
    image: '/images/campaign-04.webp'
  },
  {
    result: '868',
    cost: 'EGP 2.07',
    spend: 'EGP 1,796.29',
    type: 'Messaging conversations',
    arType: 'محادثات مراسلة',
    image: '/images/campaign-05.webp'
  }
];

function App() {
  const [lang, setLang] = useState('en');
  const [open, setOpen] = useState(false);

  const ar = lang === 'ar';
  const t = (en, ara) => ar ? ara : en;

  const nav = [
    ['expertise', t('Expertise', 'التخصصات')],
    ['results', t('Results', 'النتائج')],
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
          <button
            className="lang"
            onClick={() => setLang(ar ? 'en' : 'ar')}
          >
            <Globe2 size={15} />
            {ar ? 'EN' : 'عربي'}
          </button>

          <a className="navcta" href="#contact">
            {t("Let's talk", 'لنتحدث')} <ArrowUpRight size={15} />
          </a>

          <button
            className="menubtn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              {t(
                'INDEPENDENT DIGITAL MARKETING PROFESSIONAL',
                'متخصص مستقل في التسويق الرقمي'
              )}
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
              <a className="btn primary" href="#results">
                {t('Explore my work', 'استكشف أعمالي')}
                <ArrowUpRight size={17} />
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

          {/* PERSONAL PORTRAIT HERO */}
          <div className="hero-visual hero-portrait-visual">
            <div className="visual-glow" />
            <div className="portrait-aura" />

            {/* ARCH PORTRAIT FRAME */}
            <div
              className="portrait-frame hero-person-frame"
              style={{
                width: '100%',
                maxWidth: '520px',
                height: 'clamp(460px, 48vw, 620px)',
                minHeight: '0',
                border: '1px solid rgba(0, 224, 198, 0.32)',
                borderRadius: '260px 260px 30px 30px',
                overflow: 'hidden',
                background: 'rgba(11, 18, 27, 0.25)',
                boxShadow: '0 0 45px rgba(0, 224, 198, 0.08)',
                position: 'relative',
                zIndex: 2,
                flexShrink: 0
              }}
            >
              <img
                className="hero-person-image"
                src="/images/eslam-portrait.png"
                alt="Eslam Mamdouh — Digital Marketing Strategist and Media Buyer"
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 18%',
                  border: 'none',
                  borderRadius: '0',
                  background: 'transparent'
                }}
              />
            </div>

            <div className="float-card">
              <span className="float-icon">
                <ChartNoAxesCombined size={19} />
              </span>

              <div>
                <b>{t('Performance Marketing', 'التسويق بالأداء')}</b>
                <small>{t('Strategy · Execution · Growth', 'استراتيجية · تنفيذ · نمو')}</small>
              </div>
            </div>

            <div className="vertical-note">
              ESLAM MAMDOUH · DIGITAL GROWTH
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="marquee">
          <div>
            {[
              'STRATEGY',
              'CREATIVITY',
              'PERFORMANCE',
              'GROWTH',
              'STRATEGY',
              'CREATIVITY',
              'PERFORMANCE',
              'GROWTH'
            ].map((x, i) => (
              <span key={i}>{x}<i>✳</i></span>
            ))}
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="section expertise" id="expertise">
          <div className="wrap">
            <div className="section-label">
              02 / {t('WHAT I DO', 'ماذا أقدم')}
            </div>

            <div className="section-head">
              <h2>
                {t('One connected approach.', 'منظومة واحدة متكاملة.')}
                <br />
                <em>
                  {t('From strategy to results.', 'من الاستراتيجية إلى النتائج.')}
                </em>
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
                  <img
                    className="service-photo"
                    src={image}
                    alt={title}
                    loading="lazy"
                  />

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

        {/* CAMPAIGN RESULTS */}
        <section className="section wrap results" id="results">
          <div className="section-label">
            03 / {t('CAMPAIGN RESULTS', 'نتائج الحملات')}
          </div>

          <div className="section-head">
            <h2>
              {t('Real campaigns.', 'حملات حقيقية.')}
              <br />
              <em>{t('Measured performance.', 'أداء قابل للقياس.')}</em>
            </h2>

            <p>
              {t(
                'Selected results from real advertising campaigns managed across different industries.',
                'مجموعة مختارة من نتائج حملات إعلانية حقيقية في مجالات مختلفة.'
              )}
            </p>
          </div>

          <div className="account-stats">
            <div className="account-stat">
              <span>
                <TrendingUp size={18} />
                {t('Total ad spend', 'إجمالي الإنفاق الإعلاني')}
              </span>
              <strong>EGP 315,839.55</strong>
            </div>

            <div className="account-stat">
              <span>
                <Eye size={18} />
                {t('Impressions', 'مرات الظهور')}
              </span>
              <strong>6,878,844</strong>
            </div>

            <div className="account-stat">
              <span>
                <Users size={18} />
                {t('Reach', 'الوصول')}
              </span>
              <strong>2,718,990</strong>
            </div>
          </div>

          <div className="campaign-grid">
            {campaigns.map((campaign, i) => (
              <article
                className="campaign-card campaign-card-visual"
                key={`${campaign.result}-${i}`}
              >
                <div className="campaign-image-wrap">
                  <img
                    className="campaign-image"
                    src={campaign.image}
                    alt={t(
                      `Campaign creative ${i + 1}`,
                      `تصميم إعلاني ${i + 1}`
                    )}
                    loading="lazy"
                  />

                  <span className="campaign-image-index">
                    0{i + 1}
                  </span>

                  <span className="campaign-image-tag">
                    {t('PERFORMANCE', 'الأداء')}
                  </span>
                </div>

                <div className="campaign-card-body">
                  <div className="campaign-result-row">
                    <strong className="campaign-result">
                      {campaign.result}
                    </strong>

                    <span className="campaign-type">
                      {t(campaign.type, campaign.arType)}
                    </span>
                  </div>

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

        {/* PREMIUM CONTACT */}
        <section className="section wrap contact" id="contact">
          <div className="section-label">
            05 / {t('LET’S CONNECT', 'لنتواصل')}
          </div>

          <div className="contact-premium">
            <div className="contact-main">
              <div className="contact-availability">
                <span className="availability-dot"></span>
                {t(
                  'AVAILABLE FOR NEW PROJECTS',
                  'متاح لاستقبال مشاريع جديدة'
                )}
              </div>

              <h2>
                {t(
                  'Have a project in mind?',
                  'عندك مشروع في بالك؟'
                )}
                <br />
                <em>
                  {t(
                    'Let’s make it happen.',
                    'خلينا نحوله لنجاح حقيقي.'
                  )}
                </em>
              </h2>

              <p>
                {t(
                  'Whether you need a performance marketing strategy, better campaign results or creative direction — let’s talk about your next move.',
                  'سواء محتاج استراتيجية تسويق، أو نتائج أفضل لحملاتك، أو توجيه إبداعي لمشروعك — خلينا نتكلم عن خطوتك الجاية.'
                )}
              </p>

              <a
                className="contact-primary-btn"
                href="https://wa.me/201110167731"
                target="_blank"
                rel="noreferrer"
              >
                {t('Start a conversation', 'ابدأ محادثة')}
                <ArrowUpRight size={19} />
              </a>
            </div>

            <div className="contact-side">
              <div className="contact-side-heading">
                <span>{t('GET IN TOUCH', 'تواصل معي')}</span>
                <span className="contact-side-line"></span>
              </div>

              <a
                className="contact-method"
                href="mailto:eslammamdouh1707@gmail.com"
              >
                <span className="contact-method-icon">
                  <Mail size={21} />
                </span>

                <span className="contact-method-text">
                  <small>{t('EMAIL ADDRESS', 'البريد الإلكتروني')}</small>
                  <strong>eslammamdouh1707@gmail.com</strong>
                </span>

                <ArrowUpRight
                  className="contact-method-arrow"
                  size={19}
                />
              </a>

              <a
                className="contact-method"
                href="https://wa.me/201110167731"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-method-icon">
                  <Phone size={21} />
                </span>

                <span className="contact-method-text">
                  <small>{t('WHATSAPP', 'واتساب')}</small>
                  <strong>+20 111 016 7731</strong>
                </span>

                <ArrowUpRight
                  className="contact-method-arrow"
                  size={19}
                />
              </a>

              <div className="contact-note">
                {t(
                  'Let’s build something meaningful together.',
                  'خلينا نبني حاجة ليها قيمة وتأثير مع بعض.'
                )}
              </div>
            </div>

            <div className="contact-decoration">EM.</div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer wrap">
        <a className="brand" href="#home">EM<span>.</span></a>

        <span>
          © {new Date().getFullYear()} Eslam Mamdouh.{' '}
          {t('All rights reserved.', 'جميع الحقوق محفوظة.')}
        </span>

        <a href="#home">
          {t('Back to top ↑', 'للأعلى ↑')}
        </a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
