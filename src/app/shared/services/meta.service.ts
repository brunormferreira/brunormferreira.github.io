import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

export interface PageMeta {
  title?: string;
  description?: string;
  url?: string;
  type?: 'website' | 'article';
}

export const SITE_URL = 'https://brunormferreira.github.io';
const DEFAULT_TITLE = 'Bruno Ramires — Frontend Engineer';
const DEFAULT_DESCRIPTION =
  'Frontend Engineer | 7+ years | Angular, React & Design Systems | Open to Remote | Available Immediately';

@Injectable({ providedIn: 'root' })
export class MetaService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly document = inject(DOCUMENT);

  updateMeta(page: PageMeta = {}): void {
    const fullTitle = page.title
      ? `${page.title} — Bruno Ramires`
      : DEFAULT_TITLE;
    const description = page.description || DEFAULT_DESCRIPTION;
    const url = `${SITE_URL}${page.url ?? '/'}`;

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });

    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({
      property: 'og:type',
      content: page.type ?? 'website',
    });

    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    this.updateCanonical(url);
  }

  resetToDefaults(): void {
    this.updateMeta();
  }

  private updateCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }
}
