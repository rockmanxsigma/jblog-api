import { Component, signal, OnInit } from '@angular/core';
import { HeaderComponent } from './components/header.component';
import { ToastContainerComponent } from './components/toast-container.component';
import { RouterOutlet } from '@angular/router';
import { AuthReloadService } from './services/auth-reload.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ToastContainerComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('web');

  constructor(private authReloadService: AuthReloadService) {}

  ngOnInit(): void {
    // Initialiser le service de rechargement d'authentification
    // Cela garantit que tous les composants qui s'y abonnent seront notifiés
    console.log('Service de rechargement d\'authentification initialisé');
  }
}
