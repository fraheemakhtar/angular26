import { Component, signal } from '@angular/core';
import { CounterComponent } from './components/counter/counter.component';
import { SignalFormsComponent } from './components/signal-forms/signal-forms.component';
import { StateManagementComponent } from './components/state-management/state-management.component';
import { SignalBasicsComponent } from './components/signal-basics/signal-basics.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CounterComponent,
    SignalFormsComponent,
    StateManagementComponent,
    SignalBasicsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular Signals Interview App');
  protected readonly activeTab = signal<'basics' | 'counter' | 'forms' | 'state'>('basics');

  setTab(tab: 'basics' | 'counter' | 'forms' | 'state') {
    this.activeTab.set(tab);
  }
}
