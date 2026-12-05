import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ScrollRevealDirective } from '../../../../shared/directives/scroll-reveal.directive';
import { ABOUT_HIGHLIGHTS, EDUCATION } from '../../../../content/portfolio-content';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ScrollRevealDirective],
  template: `
    <section id="about" class="about">
      <div class="section-cmd">
        <span class="prompt">bruno&#64;portfolio</span
        ><span class="colon">:</span><span class="path">~/about</span
        ><span class="dollar">$</span>
        <span class="command"> cat about.txt</span>
      </div>

      <div class="about-content" appScrollReveal>
        <div class="terminal-window">
          <div class="terminal-header">
            <span class="dot red"></span>
            <span class="dot yellow"></span>
            <span class="dot green"></span>
            <span class="terminal-title">about.txt</span>
          </div>
          <div class="terminal-body">
            <p class="about-text">
              <span class="line-num">1</span>
              Frontend Engineer with
              <span class="highlight">7+ years</span> building
            </p>
            <p class="about-text">
              <span class="line-num">2</span>
              enterprise SPAs, PWAs, and token-based design
            </p>
            <p class="about-text">
              <span class="line-num">3</span>
              systems in <span class="highlight-angular">Angular</span> and
              <span class="highlight-react">React</span> for financial
            </p>
            <p class="about-text">
              <span class="line-num">4</span>
              services and enterprise software.
            </p>
            <p class="about-text">
              <span class="line-num">5</span>
            </p>
            <p class="about-text">
              <span class="line-num">6</span>
              Owns delivery end to end: greenfield architecture,
            </p>
            <p class="about-text">
              <span class="line-num">7</span>
              legacy modernization, Node.js tooling, AI workflows.
            </p>
            <p class="about-text">
              <span class="line-num">8</span>
            </p>
            <p class="about-text">
              <span class="line-num">9</span>
              Quality-first: WCAG 2.1 AA, 90%+ coverage,
            </p>
            <p class="about-text">
              <span class="line-num">10</span>
              SonarQube/Veracode gates, Datadog observability.
            </p>
          </div>
        </div>

        <div class="about-highlights">
          @for (item of highlights; track item.label) {
            <div class="highlight-card">
              <span class="highlight-icon">{{ item.icon }}</span>
              <span class="highlight-value">{{ item.value }}</span>
              <span class="highlight-label">{{ item.label }}</span>
            </div>
          }
        </div>

        <div class="education" appScrollReveal>
          <p class="education-header">// education</p>
          @for (item of education; track item.course) {
            <p class="education-line">
              <span class="bullet">▸</span>
              <strong>{{ item.course }}</strong>
              <span>— {{ item.school }}</span>
              <span class="education-period">({{ item.period }})</span>
            </p>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly highlights = ABOUT_HIGHLIGHTS;
  readonly education = EDUCATION;
}
