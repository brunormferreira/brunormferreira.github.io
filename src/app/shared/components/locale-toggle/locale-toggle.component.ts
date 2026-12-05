import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { Locale } from '../../../content/posts.models';
import { LocaleService } from '../../services/locale.service';

interface LocaleOption {
  value: Locale;
  label: string;
  ariaLabel: string;
}

@Component({
  selector: 'app-locale-toggle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (option of options; track option.value; let last = $last) {
      <button
        type="button"
        class="locale-btn"
        [class.active]="locale() === option.value"
        [attr.aria-pressed]="locale() === option.value"
        [attr.aria-label]="option.ariaLabel"
        (click)="select(option.value)"
      >
        {{ option.label }}
      </button>
      @if (!last) {
        <span class="locale-divider" aria-hidden="true">|</span>
      }
    }
  `,
  host: {
    role: 'group',
    'aria-label': 'Language selection',
  },
  styleUrl: './locale-toggle.component.scss',
})
export class LocaleToggleComponent {
  private readonly localeService = inject(LocaleService);

  readonly locale = this.localeService.locale;
  readonly changed = output<Locale>();

  readonly options: ReadonlyArray<LocaleOption> = [
    { value: 'pt-br', label: 'PT', ariaLabel: 'Mudar para português' },
    { value: 'en-us', label: 'EN', ariaLabel: 'Switch to English' },
  ];

  select(locale: Locale): void {
    if (locale === this.locale()) return;
    this.localeService.setLocale(locale);
    this.changed.emit(locale);
  }
}
