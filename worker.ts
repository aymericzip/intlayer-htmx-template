import { localeDetector } from '@intlayer/core/localization';
import { defaultLocale, isDeclaredLocale, type Locale, locales } from 'intlayer';
import { renderBody, renderCart, renderPage } from './src/views';

const LOCALE_COOKIE = 'INTLAYER_LOCALE';

/** Same rules as `src/index.ts`: the cookie, then the header, then `Accept-Language`. */
const getRequestLocale = (request: Request): Locale => {
  const cookie = new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]+)`).exec(
    request.headers.get('cookie') ?? ''
  )?.[1];
  const chosen = cookie ?? request.headers.get('x-intlayer-locale');

  if (chosen && isDeclaredLocale(chosen)) return chosen as Locale;

  return localeDetector(
    { 'accept-language': request.headers.get('accept-language') ?? '' },
    locales as Locale[],
    defaultLocale
  );
};

const parseItemCount = (value: unknown): number => {
  const itemCount = Number(value);

  return Number.isFinite(itemCount) && itemCount >= 0 ? Math.floor(itemCount) : 0;
};

const html = (body: string, headers: Record<string, string> = {}): Response =>
  new Response(body, {
    headers: { 'content-type': 'text/html; charset=utf-8', ...headers },
  });

export default {
  async fetch(request: Request): Promise<Response> {
    const { pathname } = new URL(request.url);
    const locale = getRequestLocale(request);
    const readForm = async () => new URLSearchParams(await request.text());

    switch (`${request.method} ${pathname}`) {
      case 'HEAD /':
      case 'GET /':
        return html(renderPage(locale, 0), { vary: 'Accept-Language, Cookie' });
      case 'POST /cart/items':
        return html(renderCart(locale, parseItemCount((await readForm()).get('itemCount')) + 1));
      case 'DELETE /cart/items':
        return html(renderCart(locale, 0));
      case 'POST /locale': {
        const form = await readForm();
        const requested = String(form.get('locale'));

        if (!isDeclaredLocale(requested)) return new Response('Unknown locale', { status: 400 });

        return html(renderBody(requested as Locale, parseItemCount(form.get('itemCount'))), {
          'set-cookie': `${LOCALE_COOKIE}=${requested}; Path=/; SameSite=Lax`,
        });
      }
      default:
        return new Response('Not found', { status: 404 });
    }
  },
};
