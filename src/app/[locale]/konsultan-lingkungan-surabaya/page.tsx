import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/Container';
import { HeroBanner } from '@/components/PageHero';
import { Faq } from '@/components/home/Faq';
import { Icon } from '@/components/Icon';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { getSite, COMPANY, EMAIL, LANDLINE_TEL, ROUTES, SITE_URL, WHATSAPP, type Locale } from '@/content/site';
import { ICONS } from '@/content/services';
import { getSurabaya, SURABAYA_PATH } from '@/content/surabaya';

type Params = { locale: string };

const PHOTO = {
  hero: '/photos/1711304548487-4950020f4d62.jpg', // bangunan pabrik dengan cerobong
  office: '/photos/1581094481644-f2ab64522498.jpg', // tim lapangan saat survei
  band: '/photos/1622322977879-af6982dcba00.jpg', // foto udara IPAL
};

const path = (l: string) => `/${l}${SURABAYA_PATH}/`;
// Jeda bertahap untuk animasi muncul (dibaca CSS sebagai --rd).
const delay = (i: number, step = 90) => ({ '--rd': `${i * step}ms` }) as CSSProperties;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params;
  const c = getSurabaya(locale as Locale);
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDesc,
    alternates: {
      canonical: path(locale),
      languages: { id: path('id'), en: path('en') },
    },
    openGraph: {
      type: 'website',
      title: c.metaTitle,
      description: c.metaDesc,
      url: `${SITE_URL}${path(locale)}`,
      siteName: COMPANY,
      locale: locale === 'en' ? 'en_US' : 'id_ID',
      images: [PHOTO.hero],
    },
  };
}

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.05 21.5a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.43 9.43 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.45 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.05.72C5.8.72.7 5.8.7 12.07c0 2 .52 3.95 1.52 5.67L.6 23.64l6.04-1.58a11.3 11.3 0 0 0 5.4 1.38c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.03z" />
  </svg>
);

export default async function SurabayaPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const c = getSurabaya(l);
  const { nav } = getSite(l);
  const url = `${SITE_URL}${path(l)}`;
  const waHref = `${WHATSAPP}?text=${encodeURIComponent(c.waText)}`;

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: COMPANY,
      url: SITE_URL,
      image: `${SITE_URL}${PHOTO.hero}`,
      telephone: LANDLINE_TEL.replace('tel:', ''),
      email: EMAIL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Tropodo Indah J-19, Waru',
        addressLocality: 'Sidoarjo',
        addressRegion: 'Jawa Timur',
        addressCountry: 'ID',
      },
      areaServed: ['Surabaya', 'Sidoarjo', 'Gresik'].map((name) => ({ '@type': 'City', name })),
      mainEntityOfPage: url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faq.list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  const eyebrow = 'mb-3 text-sm font-bold uppercase tracking-wide text-brand';
  const h2 = 'm-0 text-3xl font-extrabold tracking-tight md:text-4xl';

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <RevealOnScroll key="surabaya" />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <HeroBanner
        title={c.h1}
        sub={c.intro}
        crumbs={[nav.home, c.crumb]}
        eyebrow={c.eyebrow}
        img={PHOTO.hero}
        imgAlt={c.office.photoAlt}
        animate
      >
        <div data-cta="sby_hero" className="mt-9 flex flex-wrap gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-lg bg-brand-bright px-6 py-4 font-bold text-white transition-transform hover:-translate-y-0.5 hover:text-white"
          >
            <WaIcon />
            {c.btnWa}
          </a>
          <Link
            href={ROUTES.contact}
            className="inline-flex items-center rounded-lg border border-white/40 px-6 py-4 font-semibold text-white transition-colors hover:bg-white/10 hover:text-white"
          >
            {c.btnQuote}
          </Link>
        </div>
      </HeroBanner>

      {/* ── Kantor di Waru ───────────────────────────────────── */}
      <Container className="grid grid-cols-1 items-center gap-12 pt-20 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div data-reveal>
          <div className={eyebrow}>{c.office.badge}</div>
          <h2 className={h2}>{c.office.title}</h2>
          <p className="m-0 mt-6 text-base leading-relaxed text-muted">{c.office.p1}</p>
          <p className="m-0 mt-4 text-base leading-relaxed text-muted">{c.office.p2}</p>
        </div>
        <div data-reveal style={delay(2)} className="relative pb-6">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-tint">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTO.office} alt={c.office.photoAlt} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div
            className="absolute bottom-0 left-4 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_14px_40px_rgba(14,42,26,0.18)] md:-left-6"
            style={{ animation: 'floatY 5s ease-in-out infinite' }}
          >
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-badge text-brand">
              <Icon paths={ICONS.pin} className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] font-bold uppercase tracking-wide text-faint">{c.office.badgeSub}</span>
              <span className="block text-sm font-extrabold text-ink">Jl. Tropodo Indah J-19, Waru</span>
            </span>
          </div>
        </div>
      </Container>

      {/* ── Tabel layanan ────────────────────────────────────── */}
      <Container className="pt-24">
        <div data-reveal>
          <div className={eyebrow}>{c.services.eyebrow}</div>
          <h2 className={`${h2} mb-9`}>{c.services.title}</h2>
        </div>
        <div data-reveal className="overflow-hidden rounded-xl border border-line">
          <table className="w-full border-collapse text-left text-[15px]">
            <thead className="bg-tint">
              <tr>
                <th scope="col" className="w-[42%] px-5 py-4 text-xs font-bold uppercase tracking-wide text-muted md:px-7">
                  {c.services.colService}
                </th>
                <th scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-muted md:px-7">
                  {c.services.colFor}
                </th>
              </tr>
            </thead>
            <tbody>
              {c.services.rows.map((r) => (
                <tr key={r.t} className="border-t border-line align-top transition-colors hover:bg-tint/60">
                  <td className="px-5 py-4 md:px-7">
                    <Link href={r.href} className="font-bold leading-snug">
                      {r.t} <span aria-hidden="true">→</span>
                    </Link>
                  </td>
                  <td className="px-5 py-4 leading-relaxed text-muted md:px-7">{r.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p data-reveal className="m-0 mt-6 flex gap-3 rounded-xl bg-tint p-5 text-sm leading-relaxed text-muted">
          <span className="font-extrabold text-brand">i</span>
          {c.services.note}
        </p>
      </Container>

      {/* ── Sektor usaha ─────────────────────────────────────── */}
      <Container className="pt-24">
        <div data-reveal>
          <div className={eyebrow}>{c.sectors.eyebrow}</div>
          <h2 className={`${h2} mb-9`}>{c.sectors.title}</h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {c.sectors.list.map((x, i) => (
            <li key={x.t} data-reveal style={delay(i % 3)}>
              <div className="group h-full rounded-xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_18px_40px_rgba(14,42,26,0.10)]">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-badge text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon paths={ICONS[x.icon]} className="h-6 w-6" />
                </span>
                <h3 className="m-0 mb-2 text-lg font-bold leading-snug">{x.t}</h3>
                <p className="m-0 text-sm leading-relaxed text-muted">{x.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      {/* ── Lima tahap ───────────────────────────────────────── */}
      <Container className="pt-24">
        <div data-reveal>
          <div className={eyebrow}>{c.steps.eyebrow}</div>
          <h2 className={`${h2} mb-10`}>{c.steps.title}</h2>
        </div>
        <div data-reveal-line className="relative">
          <div className="h-0.5 w-full bg-line">
            <div className="rv-fill h-full w-full bg-brand" />
          </div>
          <ol className="m-0 grid list-none grid-cols-1 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {c.steps.list.map((x, i) => (
              <li key={x.t} data-reveal style={delay(i, 140)} className="relative pr-6 pt-8">
                <span className="absolute -top-[7px] left-0 hidden h-3 w-3 rounded-full bg-brand ring-4 ring-white lg:block" />
                <div className="mb-3.5 text-4xl font-extrabold text-brand">{String(i + 1).padStart(2, '0')}</div>
                <div className="mb-2 text-[17px] font-bold">{x.t}</div>
                <div className="text-sm leading-relaxed text-muted">{x.d}</div>
              </li>
            ))}
          </ol>
        </div>
        <p data-reveal className="m-0 mt-8 max-w-[760px] text-[15px] leading-relaxed text-muted">{c.steps.note}</p>
      </Container>

      {/* ── Satu tim: dokumen sampai IPAL (pita foto) ────────── */}
      <section data-reveal-zoom className="relative mt-24 overflow-hidden bg-forest">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PHOTO.band} alt={c.team.photoAlt} loading="lazy" className="rv-img absolute inset-0 h-full w-full object-cover" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(90deg,rgba(14,42,26,.95) 0%,rgba(14,42,26,.82) 50%,rgba(14,42,26,.35) 100%)' }}
        />
        <Container className="relative py-24 md:py-28">
          <div data-reveal className="max-w-[680px] text-white">
            <div className="mb-4 text-sm font-bold uppercase tracking-wide text-soft">{c.team.eyebrow}</div>
            <h2 className="m-0 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{c.team.title}</h2>
            <p className="m-0 mt-6 text-base leading-relaxed text-ondark">{c.team.p1}</p>
            <p className="m-0 mt-4 text-base leading-relaxed text-ondark">
              {c.team.p2a}
              <Link href={ROUTES.portfolio} className="font-bold text-white underline underline-offset-4 hover:text-soft">
                {c.team.portfolio}
              </Link>
              {c.team.p2b}
              <Link href={ROUTES.legal} className="font-bold text-white underline underline-offset-4 hover:text-soft">
                {c.team.legal}
              </Link>
              {c.team.p2c}
            </p>
          </div>
        </Container>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <Container className="pt-24">
        <div data-reveal>
          <Faq title={c.faq.title} sub={c.faq.sub} cta={c.faq.cta} list={c.faq.list} />
        </div>
      </Container>

      {/* ── Penutup / CTA ────────────────────────────────────── */}
      <Container className="pt-24">
        <div data-reveal className="relative overflow-hidden rounded-2xl bg-forest p-8 text-white md:p-14">
          <div
            className="pointer-events-none absolute bottom-0 right-0 top-0 w-1/2"
            style={{
              backgroundImage: 'radial-gradient(rgba(143,220,147,.16) 1px,transparent 1px)',
              backgroundSize: '22px 22px',
              WebkitMaskImage: 'linear-gradient(270deg,#000,transparent)',
              maskImage: 'linear-gradient(270deg,#000,transparent)',
            }}
          />
          <div className="relative max-w-[720px]">
            <div className="mb-3 text-sm font-bold uppercase tracking-wide text-soft">{c.closing.eyebrow}</div>
            <h2 className="m-0 mb-4 text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">{c.closing.title}</h2>
            <p className="m-0 text-base leading-relaxed text-ondark">{c.closing.text}</p>
            <div data-cta="sby_closing" className="mt-9 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-4 font-bold text-forest transition-transform hover:-translate-y-0.5 hover:text-forest"
              >
                <WaIcon />
                {c.closing.btnWa}
              </a>
              <Link
                href={ROUTES.contact}
                className="inline-flex items-center rounded-lg border border-white/50 px-6 py-4 font-bold text-white hover:bg-white/10 hover:text-white"
              >
                {c.closing.btnQuote}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
