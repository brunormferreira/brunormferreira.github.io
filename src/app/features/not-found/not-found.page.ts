import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MetaService } from '../../shared/services/meta.service';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section>
      <div class="terminal">
        <p>
          <span class="prompt">bruno&#64;dev</span><span class="muted">:~$</span>
          cd {{ path }}
        </p>
        <p class="error">bash: cd: {{ path }}: No such file or directory</p>
        <p class="code">exit 404</p>
        <nav class="actions" aria-label="Recovery links">
          <a routerLink="/">&gt; cd ~</a>
          <a routerLink="/posts">&gt; ls posts/</a>
        </nav>
      </div>
    </section>
  `,
  styles: `
    @use '../../../styles/variables' as *;

    .terminal {
      border: 1px solid $border-color;
      border-radius: 4px;
      padding: $spacing-xl;
      background: rgba($bg-card, 0.85);
      font-size: $font-size-sm;
      line-height: 2;
      overflow-wrap: anywhere;
    }
    .prompt { color: $text-primary; }
    .muted { color: $text-muted; }
    .error { color: $text-accent; }
    .code { color: $text-muted; }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: $spacing-lg;
      margin-top: $spacing-lg;
    }
  `,
})
export class NotFoundPageComponent {
  readonly path = inject(Router).url;

  constructor() {
    inject(MetaService).updateMeta({
      title: '404',
      description: 'Page not found.',
    });
  }
}
