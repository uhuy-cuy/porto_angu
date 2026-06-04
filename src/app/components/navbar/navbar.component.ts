import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit, OnDestroy {
  readonly navItems = NAV_ITEMS;
  readonly profile = PROFILE;
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeSection = signal('hero');

  private sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.updateActiveSection();
    }
  }

  ngOnDestroy(): void {
    this.setBodyScrollLock(false);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.scrolled.set(window.scrollY > 24);
    this.updateActiveSection();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (isPlatformBrowser(this.platformId) && window.innerWidth > 768 && this.menuOpen()) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }

  toggleMenu(): void {
    const next = !this.menuOpen();
    this.menuOpen.set(next);
    this.setBodyScrollLock(next);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    this.setBodyScrollLock(false);
  }

  scrollTo(sectionId: string): void {
    this.closeMenu();
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = this.document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private updateActiveSection(): void {
    const offset = 120;
    let current = 'hero';

    for (const id of this.sectionIds) {
      const section = this.document.getElementById(id);
      if (section && window.scrollY >= section.offsetTop - offset) {
        current = id;
      }
    }

    this.activeSection.set(current);
  }

  private setBodyScrollLock(lock: boolean): void {
    this.document.body.classList.toggle('nav-open', lock);
  }
}
