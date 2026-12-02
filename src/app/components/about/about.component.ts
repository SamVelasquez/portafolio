import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  readonly showMore = signal(false);

  toggleMore(): void {
    this.showMore.update(v => !v);
  }
}
