import { Link } from '@/i18n/navigation';
import { Container } from './Container';
import {
  getSite, ROUTES, WHATSAPP, PHONE_DISPLAY, LANDLINE_DISPLAY, LANDLINE_TEL,
  ADDRESS_LINE1, ADDRESS_LINE2, EMAIL, type Locale,
} from '@/content/site';
import { getServices } from '@/content/services';
import { getSurabaya, SURABAYA_PATH } from '@/content/surabaya';

export function Footer({ locale }: { locale: Locale }) {
  const { t, nav } = getSite(locale);

  return (
    <footer className="mt-28 bg-forest text-ondark">
      <Container className="pb-8 pt-16">
        <div className="grid grid-cols-1 gap-10 border-b border-dark2 pb-10 text-sm leading-loose sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-2 text-base font-extrabold text-white">
              PT Enviro Resources Indonesia
            </div>
            {ADDRESS_LINE1}
            <br />
            {ADDRESS_LINE2}
          </div>

          <div>
            <div className="mb-2 font-bold text-white">{t.footer.company}</div>
            <div className="flex flex-col">
              <Link href={ROUTES.about} className="text-ondark hover:text-white">{nav.about}</Link>
              <Link href={ROUTES.team} className="text-ondark hover:text-white">{nav.team}</Link>
              <Link href={ROUTES.legal} className="text-ondark hover:text-white">{nav.legal}</Link>
              <Link href={ROUTES.articles} className="text-ondark hover:text-white">{nav.articles}</Link>
            </div>
          </div>

          <div>
            <div className="mb-2 font-bold text-white">{nav.services}</div>
            <div className="flex flex-col">
              {getServices(locale).map((s) => (
                <Link key={s.slug} href={`${ROUTES.services}/${s.slug}`} className="text-ondark hover:text-white">
                  {s.short}
                </Link>
              ))}
              <Link href={SURABAYA_PATH} className="text-ondark hover:text-white">
                {getSurabaya(locale).crumb}
              </Link>
              {/* Prasarana & limbah non-B3 belum punya halaman detail */}
              {(t.footer.svc as string[]).slice(2).map((s) => (
                <Link key={s} href={ROUTES.services} className="text-ondark hover:text-white">
                  {s}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 font-bold text-white">{nav.contact}</div>
            <div className="flex flex-col">
              <a href={LANDLINE_TEL} className="text-ondark hover:text-white">{LANDLINE_DISPLAY}</a>
              <a href={WHATSAPP} className="text-ondark hover:text-white">{PHONE_DISPLAY}</a>
              <a href={`mailto:${EMAIL}`} className="text-ondark hover:text-white">{EMAIL}</a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 pt-6 text-[13px]">
          <span>© 2026 PT Enviro Resources Indonesia</span>
          <span>Solutions for a Greener Tomorrow</span>
        </div>
      </Container>
    </footer>
  );
}
