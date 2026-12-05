import { Injectable, computed, signal } from '@angular/core';
import { Locale, SUPPORTED_LOCALES } from '../../content/posts.models';

const LOCALE_STORAGE_KEY = 'app-locale';
const DEFAULT_LOCALE: Locale = 'pt-br';

const UI_STRINGS = {
  'pt-br': {
    backToPosts: '← voltar para posts',
    openPost: 'abrir post →',
    noPosts: 'Nenhum post encontrado para este filtro.',
    notFound: 'Post não encontrado:',
    minRead: 'min de leitura',
    previous: '← anterior',
    next: 'próximo →',
    copy: 'copiar',
    copied: 'copiado!',
    all: 'todos',
  },
  'en-us': {
    backToPosts: '← back to posts',
    openPost: 'open post →',
    noPosts: 'No posts found for this filter.',
    notFound: 'Post not found:',
    minRead: 'min read',
    previous: '← previous',
    next: 'next →',
    copy: 'copy',
    copied: 'copied!',
    all: 'all',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiStrings = (typeof UI_STRINGS)[Locale];

function isLocale(value: string | null): value is Locale {
  return !!value && (SUPPORTED_LOCALES as ReadonlyArray<string>).includes(value);
}

function detectLocale(): Locale {
  if (typeof localStorage === 'undefined') return DEFAULT_LOCALE;

  const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
  if (isLocale(stored)) return stored;

  const browserLang = navigator.language?.toLowerCase() ?? '';
  return browserLang.startsWith('pt') ? 'pt-br' : 'en-us';
}

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly _locale = signal<Locale>(detectLocale());

  readonly locale = this._locale.asReadonly();
  readonly t = computed<UiStrings>(() => UI_STRINGS[this._locale()]);

  setLocale(locale: Locale): void {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    this._locale.set(locale);
  }

  /** Formats a `YYYY-MM-DD` date in the active locale without timezone drift. */
  formatDate(
    isoDate: string,
    options: Intl.DateTimeFormatOptions = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    },
  ): string {
    return new Intl.DateTimeFormat(this._locale(), {
      ...options,
      timeZone: 'UTC',
    }).format(new Date(`${isoDate}T00:00:00Z`));
  }
}
