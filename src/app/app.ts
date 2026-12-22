import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { ICONS } from './icons';
import {
  ARTIST_NAME,
  BACKGROUND_VIDEO,
  HERO,
  PROFILE_IMAGE,
  RELEASES,
  SOCIAL_LINKS,
} from './site-content';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.arrowLeft)': 'previous()',
    '(document:keydown.arrowRight)': 'next()',
  },
})
export class App {
  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('bgVideo');
  private readonly heroZone = viewChild<ElementRef<HTMLElement>>('heroZone');
  private readonly heroPoster = viewChild<ElementRef<HTMLElement>>('heroPoster');

  protected readonly artistName = ARTIST_NAME;
  protected readonly hero = HERO;
  protected readonly profileImage = PROFILE_IMAGE;

  protected readonly backgroundVideo = BACKGROUND_VIDEO;
  protected readonly releases = RELEASES;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly icons = ICONS;

  protected readonly index = signal(0);
  protected readonly release = computed(() => this.releases[this.index()]);
  protected readonly counter = computed(
    () => `${pad(this.index() + 1)} / ${pad(this.releases.length)}`,
  );

  constructor() {
    // Startar videon när sidan visas.
    afterNextRender(() => this.playVideo());

    // Affischtexten passas in när sidan visas och när fönstret ändrar storlek.
    afterNextRender(() => {
      const zone = this.heroZone()?.nativeElement;
      if (!zone) return;
      new ResizeObserver(() => this.fitHero()).observe(zone);
    });
  }

  /**
   * Ställer upp den stora texten som en affisch: varje rad får den textstorlek som gör
   * att raden fyller hela affischens bredd. Blir affischen högre än ytan den har på
   * sidan krymps bredden tills den ryms.
   */
  private fitHero(): void {
    const zone = this.heroZone()?.nativeElement;
    const poster = this.heroPoster()?.nativeElement;
    if (!zone || !poster) return;

    const measure = (line: HTMLElement): number => {
      line.style.fontSize = '100px';
      return line.offsetWidth;
    };

    const fit = (width: number): void => {
      poster.style.width = `${width}px`;

      // Rad 1 och 2: hela bredden.
      const [first, outline] = poster.querySelectorAll<HTMLElement>('.hero-row > .hero-fit');
      first.style.fontSize = `${(100 * width) / measure(first)}px`;
      const rowSize = (100 * width) / measure(outline);
      outline.style.fontSize = `${rowSize}px`;

      // Rad 3: ordet får samma storlek som rad 2, texten i plattan fyller resten.
      poster.querySelector<HTMLElement>('.hero-last')!.style.fontSize = `${rowSize}px`;
      const plate = poster.querySelector<HTMLElement>('.hero-action')!;
      const action = plate.querySelector<HTMLElement>('.hero-fit')!;
      action.style.fontSize = '1px';
      const style = getComputedStyle(plate);
      const room = plate.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      action.style.fontSize = `${Math.min((100 * room) / measure(action), rowSize * 0.5)}px`;
    };

    // 0.94: marginal för att affischen står lite på snedden.
    const maxWidth = Math.min(zone.clientWidth * 0.94, 1100);
    fit(maxWidth);
    const height = poster.offsetHeight;
    const maxHeight = zone.clientHeight * 0.94;
    if (height > maxHeight) fit((maxWidth * maxHeight) / height);
  }

  /**
   * Webbläsare startar bara video automatiskt om den är ljudlös. Därför sätts
   * ljudlöst läge på själva elementet innan uppspelningen startas.
   */
  private playVideo(): void {
    const video = this.video()?.nativeElement;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;

    const start = (): void => {
      video.play().catch(() => {});
    };
    start();
    // Försök igen när videon har laddats och när fliken blir synlig igen.
    video.addEventListener('canplay', start);
    document.addEventListener('visibilitychange', start);
    // Nekar webbläsaren start utan att besökaren gjort något (t.ex. i strömsparläge),
    // startar videon vid första tryck, klick eller tangent.
    for (const type of ['pointerdown', 'touchstart', 'keydown']) {
      document.addEventListener(type, start, { once: true, passive: true });
    }
  }

  protected previous(): void {
    this.step(-1);
  }

  protected next(): void {
    this.step(1);
  }

  private step(delta: number): void {
    const count = this.releases.length;
    this.index.update((i) => (i + delta + count) % count);
  }
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}
