import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Categories} from './components/categories/categories';
import {Carousel} from './components/carousel/carousel';
import {Body} from './components/body/body';
import {Footer} from './components/footer/footer';
import {Navbar} from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    Navbar,
    Categories,
    Carousel,
    Body,
    Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular_Project_Eureka');
}
