import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('playlist');
  viewMode = signal<'grid' | 'cards'>('grid');

  toggleView() {
    this.viewMode.set(this.viewMode() === 'grid' ? 'cards' : 'grid');
  }
}
