import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { HomeContactComponent } from '../home/home-contact.component';
import { ProjectsComponent } from '../projects/projects.component';
import { ServicesComponent } from '../services/services.component';
import { AboutComponent } from './about.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [
    HeaderComponent,
    AboutComponent,
    ServicesComponent,
    ProjectsComponent,
    HomeContactComponent,
    FooterComponent,
  ],
  template: `
    <div class="min-h-screen bg-white transition-colors duration-300 dark:bg-black">
      <app-header area="business" />
      <main id="main-content" tabindex="-1">
        <section
          id="home"
          class="relative overflow-hidden bg-white px-6 py-20 dark:bg-black sm:px-12 lg:px-20"
        >
          <div class="relative mx-auto max-w-5xl">
            <p class="text-xs font-bold uppercase tracking-[0.22em] text-[#0078D4] dark:text-[#00A2FF]">
              Softwareentwicklung aus Kiel
            </p>
            <h1
              class="mt-4 max-w-4xl text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl"
            >
              Ihre Idee. Mein&nbsp;Code.
              <span class="block text-blue-600 dark:text-blue-400">Gemeinsam läuft’s.</span>
            </h1>
            <p class="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              Moin, ich bin Sonja, selbstständige Softwareentwicklerin aus Kiel. Ich berate Unternehmen
              und Vereine, entwickle ihre Website oder Software und betreue sie auch danach. Sie
              bekommen alles aus einer Hand und müssen sich um die Technik nicht mehr kümmern.
            </p>
          </div>
        </section>
        <app-about />
        <app-services />
        <app-projects />
        <app-home-contact />
      </main>
      <app-footer />
    </div>
  `,
})
export class AboutPageComponent implements OnInit {
  constructor(
    private readonly titleService: Title,
    private readonly metaService: Meta,
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Sonja Waldenspuhl | Softwareentwicklung & digitale Lösungen');
    this.metaService.updateTag({
      name: 'description',
      content:
        'Sonja Waldenspuhl: Softwareentwicklerin aus Kiel. Fähigkeiten, Leistungen und ausgewählte digitale Projekte.',
    });
  }
}
