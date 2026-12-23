import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-imprint',
  standalone: true,
  imports: [CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './imprint.component.html',
  styleUrl: './imprint.component.css',
})
export class ImprintComponent implements OnInit {
  constructor(
    private titleService: Title,
    private metaService: Meta,
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Impressum - Sonja Waldenspuhl');
    this.metaService.updateTag({
      name: 'description',
      content: 'Impressum von Sonja Waldenspuhl, Softwareentwicklung und IT-Beratung aus Kiel.',
    });
    this.metaService.updateTag({ name: 'robots', content: 'noindex, follow' });
  }
}
