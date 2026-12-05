import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { LocaleToggleComponent } from '../../shared/components/locale-toggle/locale-toggle.component';
import { POSTS } from '../../content/generated/posts.generated';
import { Post } from '../../content/posts.models';
import { LocaleService } from '../../shared/services/locale.service';
import { MetaService } from '../../shared/services/meta.service';

const ALL = 'all';

@Component({
  selector: 'app-posts-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ScrollRevealDirective, LocaleToggleComponent],
  template: `
    <section id="posts" class="posts">
      <div class="section-cmd">
        <span class="prompt">bruno&#64;dev</span
        ><span class="colon">:</span><span class="path">~/posts</span
        ><span class="dollar">$</span>
        <span class="command"> cat index.md | grep --tag</span>
      </div>

      <div class="filters" appScrollReveal role="group" aria-label="Posts filters">
        <app-locale-toggle class="locale-toggle" (changed)="setFilter(ALL)" />

        @for (option of filterOptions(); track option) {
          <button
            type="button"
            class="filter-btn"
            [class.active]="activeFilter() === option"
            [attr.aria-pressed]="activeFilter() === option"
            (click)="setFilter(option)"
          >
            {{ option === ALL ? t().all : option }}
          </button>
        }
      </div>

      @if (filteredPosts().length > 0) {
        <div class="post-list">
          @for (post of filteredPosts(); track post.slug) {
            <article class="post-card" appScrollReveal>
              <div class="post-header">
                <time class="post-date" [attr.datetime]="post.publishedAt">
                  {{ formatDate(post.publishedAt) }}
                </time>
                <span class="post-category">{{ post.category }}</span>
              </div>

              <h3 class="post-title">
                <a [routerLink]="['/posts', post.slug]">{{ post.title }}</a>
              </h3>
              <p class="post-desc">{{ post.description }}</p>

              @if (post.tags.length > 0) {
                <div class="post-tags">
                  @for (tag of post.tags; track tag) {
                    <span class="tag">#{{ tag }}</span>
                  }
                </div>
              }

              <span class="post-link" aria-hidden="true">{{ t().openPost }}</span>
            </article>
          }
        </div>
      } @else {
        <div class="empty-state" appScrollReveal>{{ t().noPosts }}</div>
      }
    </section>
  `,
  styleUrl: './posts.page.scss',
})
export class PostsPageComponent {
  private readonly router = inject(Router);
  private readonly localeService = inject(LocaleService);

  protected readonly ALL = ALL;

  /** Bound from the `?tag=` query param via withComponentInputBinding. */
  readonly tag = input<string>();

  readonly t = this.localeService.t;

  private readonly localePosts = computed(() =>
    POSTS.filter((p) => p.locale === this.localeService.locale()),
  );

  readonly filterOptions = computed(() => [
    ALL,
    ...buildFilterOptions(this.localePosts()),
  ]);

  readonly activeFilter = computed(() => {
    const raw = this.tag()?.trim().toLowerCase();
    if (!raw) return ALL;
    return this.filterOptions().find((o) => o.toLowerCase() === raw) ?? ALL;
  });

  readonly filteredPosts = computed(() => {
    const filter = this.activeFilter();
    const posts = this.localePosts();
    return filter === ALL ? posts : posts.filter((p) => matchesFilter(p, filter));
  });

  constructor() {
    inject(MetaService).updateMeta({
      title: 'Posts',
      description:
        'Technical articles on Angular, React, frontend architecture, and developer experience.',
      url: '/posts',
    });
  }

  setFilter(filter: string): void {
    this.router.navigate([], {
      queryParams: { tag: filter === ALL ? null : filter },
      queryParamsHandling: 'merge',
    });
  }

  formatDate(isoDate: string): string {
    return this.localeService.formatDate(isoDate);
  }
}

function buildFilterOptions(posts: ReadonlyArray<Post>): string[] {
  const options = new Set(posts.flatMap((p) => [p.category, ...p.tags]));
  return [...options].sort((a, b) => a.localeCompare(b));
}

function matchesFilter(post: Post, filter: string): boolean {
  const normalized = filter.toLowerCase();
  return [post.category, ...post.tags].some(
    (value) => value.toLowerCase() === normalized,
  );
}
