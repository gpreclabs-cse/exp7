import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tab } from './tab/tab';
import { TabContainer } from './tab-container/tab-container';
@Component({
  selector: 'app-root',
  imports: [Tab,TabContainer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exp7');
}