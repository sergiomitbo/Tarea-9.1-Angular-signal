import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppNavbar } from './components/shared/app-navbar/app-navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AppNavbar], 
  templateUrl: './app.html',

})
export class App {
  title = signal('Angular Signal Starter');
}
