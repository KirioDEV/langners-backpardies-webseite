import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { inject } from '@angular/core';

@Component({
  selector: 'app-maps',
  templateUrl: './maps.html',
  styleUrl: './maps.css',
})
export class MapsComponent {
  private sanitizer = inject(DomSanitizer);

  // TODO: Koordinaten / Adresse ggf. präzisieren
  readonly mapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1039.886620450166!2d10.80179626974024!3d52.256049998249615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47af89060a4d065d%3A0x7c4b4d9b767a7bd3!2sLangners%20Backparadies!5e1!3m2!1sde!2sde!4v1779271672879!5m2!1sde!2sde'
  );
}

