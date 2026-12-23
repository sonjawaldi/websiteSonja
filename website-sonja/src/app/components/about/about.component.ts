import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutSkillsTableComponent } from './about-skills-table.component';
import { CredentialsComponent } from '../credentials/credentials.component';

@Component({
  selector: 'app-about',
  imports: [CommonModule, AboutSkillsTableComponent, CredentialsComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  standalone: true,
})
export class AboutComponent {
  showMoreSkills: boolean = false;

  toggleSkills(): void {
    this.showMoreSkills = !this.showMoreSkills;
  }
}
