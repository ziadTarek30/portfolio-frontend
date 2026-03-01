import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './layout/home/home';
import { Footer } from './layout/shared/footer/footer';
import { Header } from './layout/shared/header/header';
import { About } from './layout/about/about';
import { Skills } from './layout/skills/skills';
import { Contact } from './layout/contact/contact';
import { Projects } from './layout/projects/projects';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Footer, Header, About, Skills, Contact, Projects],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myPortfolio');
  ngAfterViewInit() {
    // Custom cursor
    const cursor = document.getElementById('cursor')!;
    const ring   = document.getElementById('cursor-ring')!;
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function animateCursor() {
      cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
      rx += (mx - rx) * .12;
      ry += (my - ry) * .12;
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      requestAnimationFrame(animateCursor);
    })();
  }
}
