import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: `
    <div class="counter-container">
      <h2>🔢 Signal Counter Component</h2>
      <p class="description">
        This component demonstrates basic <strong>signal()</strong>, <strong>computed()</strong>, and <strong>effect()</strong> usage.
      </p>
      
      <div class="counter-display">
        <span class="count">{{ count() }}</span>
      </div>
      
      <div class="button-group">
        <button class="btn decrement" (click)="decrement()">➖ Decrement</button>
        <button class="btn reset" (click)="reset()">🔄 Reset</button>
        <button class="btn increment" (click)="increment()">➕ Increment</button>
      </div>
      
      <div class="computed-section">
        <h3>Computed Signals</h3>
        <div class="computed-values">
          <div class="computed-item">
            <span class="label">Doubled:</span>
            <span class="value">{{ doubled() }}</span>
          </div>
          <div class="computed-item">
            <span class="label">Squared:</span>
            <span class="value">{{ squared() }}</span>
          </div>
          <div class="computed-item">
            <span class="label">Is Even:</span>
            <span class="value" [class.true]="isEven()" [class.false]="!isEven()">{{ isEven() }}</span>
          </div>
          <div class="computed-item">
            <span class="label">Is Positive:</span>
            <span class="value" [class.true]="isPositive()" [class.false]="!isPositive()">{{ isPositive() }}</span>
          </div>
        </div>
      </div>
      
      <div class="effect-log">
        <h3>Effect Log (check console)</h3>
        <p>Effect runs automatically when count changes!</p>
        <div class="history">
          <strong>History:</strong>
          @for (item of history(); track $index) {
            <span class="history-item">{{ item }}</span>
          }
        </div>
      </div>
      
      <div class="code-explanation">
        <h3>📝 Interview Key Points:</h3>
        <ul>
          <li><strong>signal()</strong> - Creates a writable signal with initial value</li>
          <li><strong>computed()</strong> - Creates a read-only signal derived from other signals</li>
          <li><strong>effect()</strong> - Runs side effects when signals change</li>
          <li><strong>.set()</strong> - Sets the signal to a new value</li>
          <li><strong>.update()</strong> - Updates based on current value</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .counter-container {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
      border-radius: 16px;
      color: white;
      margin-bottom: 2rem;
    }
    h2 { margin-top: 0; }
    .description { opacity: 0.9; margin-bottom: 1.5rem; }
    .counter-display {
      display: flex;
      justify-content: center;
      margin: 2rem 0;
    }
    .count {
      font-size: 5rem;
      font-weight: bold;
      background: rgba(255,255,255,0.2);
      padding: 1rem 3rem;
      border-radius: 16px;
    }
    .button-group {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 2rem;
    }
    .btn {
      padding: 1rem 2rem;
      font-size: 1.1rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.3); }
    .increment { background: #4CAF50; color: white; }
    .decrement { background: #f44336; color: white; }
    .reset { background: #FF9800; color: white; }
    .computed-section, .effect-log {
      background: rgba(255,255,255,0.1);
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
    }
    h3 { margin-top: 0; }
    .computed-values { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.5rem; }
    .computed-item { display: flex; justify-content: space-between; padding: 0.5rem; background: rgba(0,0,0,0.1); border-radius: 4px; }
    .value.true { color: #4CAF50; font-weight: bold; }
    .value.false { color: #f44336; font-weight: bold; }
    .history { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }
    .history-item { background: rgba(255,255,255,0.2); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.9rem; }
    .code-explanation {
      background: rgba(0,0,0,0.2);
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
    }
    .code-explanation ul { margin: 0; padding-left: 1.5rem; }
    .code-explanation li { margin: 0.5rem 0; }
  `]
})
export class CounterComponent {
  // Basic writable signal
  count = signal(0);
  
  // History signal to track changes
  history = signal<number[]>([0]);
  
  // Computed signals - automatically update when count changes
  doubled = computed(() => this.count() * 2);
  squared = computed(() => this.count() * this.count());
  isEven = computed(() => this.count() % 2 === 0);
  isPositive = computed(() => this.count() > 0);
  
  constructor() {
    // Effect - runs whenever count signal changes
    effect(() => {
      console.log(`🔔 Effect triggered! Count is now: ${this.count()}`);
    });
  }
  
  increment() {
    this.count.update(value => value + 1);
    this.updateHistory();
  }
  
  decrement() {
    this.count.update(value => value - 1);
    this.updateHistory();
  }
  
  reset() {
    this.count.set(0);
    this.history.set([0]);
  }
  
  private updateHistory() {
    this.history.update(h => [...h.slice(-9), this.count()]);
  }
}
