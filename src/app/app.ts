import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ViewerComponent } from './components/viewer/viewer.component.ts';


@Component({
  selector: 'app-root',
  imports: [ViewerComponent,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TilesViewer');
}
