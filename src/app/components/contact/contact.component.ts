import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_LINKS, PROFILE } from '../../data/portfolio.data';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, RevealOnScrollDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  readonly profile = PROFILE;
  readonly contactLinks = CONTACT_LINKS;
  readonly toastMessage = signal('');
  readonly toastVisible = signal(false);
  readonly submitting = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.showToast('Lengkapi nama dan pesan terlebih dahulu.');
      return;
    }

    const { name, message } = this.form.getRawValue();
    this.submitting.set(true);

    const subject = encodeURIComponent('Pesan dari Portfolio');
    const body = encodeURIComponent(`Nama: ${name}\n\nPesan:\n${message}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${subject}&body=${body}`;

    window.open(gmailUrl, '_blank');
    this.showToast('Membuka Gmail...');
    this.form.reset();
    this.submitting.set(false);
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    this.toastVisible.set(true);
    window.setTimeout(() => this.toastVisible.set(false), 3200);
  }
}
