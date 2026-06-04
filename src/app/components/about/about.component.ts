import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly profile = PROFILE;

  readonly stats = [
    { label: 'Frontend', value: 88 },
    { label: 'Backend', value: 85 },
    { label: 'Database', value: 84 },
  ];
}
