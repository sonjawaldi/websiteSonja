import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../logo/logo.component';
import { AnalyticsConsentService } from '../../services/analytics-consent.service';

@Component({
  selector: 'app-footer',
  imports: [LogoComponent, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  readonly consent = inject(AnalyticsConsentService);
}
