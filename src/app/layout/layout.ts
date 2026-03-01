import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { Footer } from './shared/footer/footer';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { Contact } from './contact/contact';
import { Projects } from './projects/projects';
import { Header } from './shared/header/header';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Home, About, Skills, Contact, Projects, Header],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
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
