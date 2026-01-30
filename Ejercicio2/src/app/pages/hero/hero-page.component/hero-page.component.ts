import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page',
  standalone: true,
  imports: [],
  templateUrl: './hero-page.component.html',
  styleUrl: './hero-page.component.css'
})
export class HeroPageComponent {


  public name = signal<string>('Ironman');
  public age  = signal<number>(45);


  getHeroDescription(): string {
    return `${ this.name() } - ${ this.age() }`;
  }


  changeHero(): void {
    this.name.set('Spiderman');
    this.age.set(22);
  }


  resetForm(): void {
    this.name.set('Ironman');
    this.age.set(45);
  }

  changeAge(): void {
    this.age.set(60);
  }
}
