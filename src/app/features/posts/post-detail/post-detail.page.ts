import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { marked } from 'marked';
import { POSTS } from '../../../content/generated/posts.generated';
import { LocaleToggleComponent } from '../../../shared/components/locale-toggle/locale-toggle.component';
import { LocaleService } from '../../../shared/services/locale.service';
import { MetaService } from '../../../shared/services/meta.service';

const COPY_FEEDBACK_MS = 1500;

@Component({
  selector: 'app-post-detail-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, LocaleToggleComponent],
  template: `
    <div
      class="reading-progress"
      role="progressbar"
      aria-label="Reading progress"
      [attr.aria-valuenow]="progressPercent()"
      aria-valuemin="0"
      aria-valuemax="100"
      [style.transform]="'scaleX(' + progress() + ')'"
    ></div>

    <section class="post-detail">
      <div class="section-cmd">
        <span class="prompt">bruno&#64;dev</span><span class="colon">:</span
        ><span class="path">~/posts</span><span class="dollar">$</span>
        <span class="command"> cat {{ slug() || 'post.md' }}</span>
      </div>

      <div class="post-toolbar">
        <a routerLink="/posts" class="back-link">{{ t().backToPosts }}</a>
        <app-locale-toggle />
      </div>

      @if (post(); as post) {
        <article class="post-shell">
          <header class="post-meta">
            <h1 class="post-title">{{ post.title }}</h1>
            <p class="post-description">{{ post.description }}</p>

            <div class="post-meta-line">
              <time [attr.datetime]="post.publishedAt">
                {{ formatDate(post.publishedAt) }}
              </time>
              <span class="meta-divider">•</span>
              <span>{{ post.category }}</span>
              <span class="meta-divider">•</span>
              <span>{{ post.readTimeMinutes }} {{ t().minRead }}</span>
            </div>
          </header>

          <div
            #content
            class="post-content"
            [innerHTML]="html()"
            (click)="onContentClick($event)"
          ></div>
        </article>

        @if (adjacent().previous || adjacent().next) {
          <nav class="post-pager" aria-label="Post navigation">
            @if (adjacent().previous; as prev) {
              <a class="pager-link" [routerLink]="['/posts', prev.slug]">
                <span class="pager-label">{{ t().previous }}</span>
                <span class="pager-title">{{ prev.title }}</span>
              </a>
            }
            @if (adjacent().next; as next) {
              <a class="pager-link pager-link--next" [routerLink]="['/posts', next.slug]">
                <span class="pager-label">{{ t().next }}</span>
                <span class="pager-title">{{ next.title }}</span>
              </a>
            }
          </nav>
        }
      } @else {
        <div class="not-found">
          {{ t().notFound }} <strong>{{ slug() }}</strong>
        </div>
      }
    </section>
  `,
  styleUrl: './post-detail.page.scss',
})
export class PostDetailPageComponent {
  private readonly localeService = inject(LocaleService);
  private readonly metaService = inject(MetaService);
  private readonly injector = inject(Injector);
  private readonly contentRef = viewChild<ElementRef<HTMLElement>>('content');

  /** Bound from the `:slug` route param via withComponentInputBinding. */
  readonly slug = input('');

  readonly t = this.localeService.t;
  readonly progress = signal(0);
  readonly progressPercent = computed(() => Math.round(this.progress() * 100));

  private readonly localePosts = computed(() =>
    POSTS.filter((p) => p.locale === this.localeService.locale()),
  );

  // Prefer the active locale; fall back to any translation that exists.
  readonly post = computed(
    () =>
      this.localePosts().find((p) => p.slug === this.slug()) ??
      POSTS.find((p) => p.slug === this.slug()) ??
      null,
  );

  readonly html = computed(() => {
    const post = this.post();
    return post ? (marked.parse(post.content, { async: false }) as string) : '';
  });

  // Posts are sorted newest-first, so "previous" is the older neighbour.
  readonly adjacent = computed(() => {
    const posts = this.localePosts();
    const index = posts.findIndex((p) => p.slug === this.slug());
    if (index === -1) return { previous: null, next: null };
    return {
      previous: posts[index + 1] ?? null,
      next: posts[index - 1] ?? null,
    };
  });

  constructor() {
    effect(() => {
      const post = this.post();
      if (!post) {
        this.metaService.resetToDefaults();
        return;
      }
      this.metaService.updateMeta({
        title: post.title,
        description: post.description,
        url: `/posts/${post.slug}`,
        type: 'article',
      });
    });

    effect(() => {
      this.html();
      afterNextRender(
        () => {
          this.addCopyButtons();
          this.onScroll();
        },
        { injector: this.injector },
      );
    });
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(
      scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0,
    );
  }

  formatDate(isoDate: string): string {
    return this.localeService.formatDate(isoDate);
  }

  onContentClick(event: MouseEvent): void {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
      '.copy-btn',
    );
    const code = button?.parentElement?.querySelector('code');
    if (!button || !code) return;

    navigator.clipboard.writeText(code.textContent ?? '').then(() => {
      button.textContent = this.t().copied;
      setTimeout(() => (button.textContent = this.t().copy), COPY_FEEDBACK_MS);
    });
  }

  // innerHTML sanitization strips <button>, so copy buttons are added post-render.
  private addCopyButtons(): void {
    const container = this.contentRef()?.nativeElement;
    if (!container) return;

    for (const pre of Array.from(container.querySelectorAll('pre'))) {
      if (pre.querySelector('.copy-btn')) continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-btn';
      button.textContent = this.t().copy;
      pre.prepend(button);
    }
  }
}
