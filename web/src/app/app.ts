import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header.component';
import { ToastContainerComponent } from './components/toast-container.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ToastContainerComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('web');
}
