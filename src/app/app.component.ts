import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    const nav = document.getElementById('navbar');
    if (window.pageYOffset > 50 && nav) {
      nav.style.padding = "10px 0";
    } else if(nav) {
      nav.style.padding = "20px 0";
    }
  }
}