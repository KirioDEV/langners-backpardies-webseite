import { Component, inject } from '@angular/core';
import { OpeningHoursService } from '../../../../services/opening-hours.service';

@Component({
  selector: 'app-opening-hours',
  templateUrl: './opening-hours.html',
  styleUrl: './opening-hours.css',
})
export class OpeningHoursComponent {
  protected openingHours = inject(OpeningHoursService);
}

