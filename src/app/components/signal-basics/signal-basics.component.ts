import { Component, signal, computed, effect, untracked } from '@angular/core';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-signal-basics',
  standalone: true,
  imports: [JsonPipe],
  template: `
    <div class="basics-container">
      <h2>📚 Signal Fundamentals Reference</h2>
      <p class="description">
        Quick reference guide for Angular Signals - perfect for interview preparation!
      </p>
      
      <div class="concepts-grid">
        <!-- signal() -->
        <div class="concept-card">
          <h3>1️⃣ signal()</h3>
          <div class="demo">
            <p>Value: <strong>{{ basicSignal() }}</strong></p>
            <button (click)="basicSignal.set('Hello!')">Set 'Hello!'</button>
            <button (click)="basicSignal.set('Goodbye!')">Set 'Goodbye!'</button>
          </div>
          <div class="code-block">
            <code>
              // Create a writable signal<br>
              const name = signal('initial');<br><br>
              // Read value<br>
              console.log(name()); // 'initial'<br><br>
              // Set new value<br>
              name.set('new value');<br><br>
              // Update based on current<br>
              name.update(v =&gt; v + '!');
            </code>
          </div>
        </div>
        
        <!-- computed() -->
        <div class="concept-card">
          <h3>2️⃣ computed()</h3>
          <div class="demo">
            <p>A: <strong>{{ numA() }}</strong> | B: <strong>{{ numB() }}</strong></p>
            <p>Sum (computed): <strong>{{ sum() }}</strong></p>
            <button (click)="incrementA()">A++</button>
            <button (click)="incrementB()">B++</button>
          </div>
          <div class="code-block">
            <code>
              const a = signal(5);<br>
              const b = signal(10);<br><br>
              // Auto-updates when a or b change<br>
              const sum = computed(() =&gt; a() + b());<br><br>
              console.log(sum()); // 15<br>
              a.set(10);<br>
              console.log(sum()); // 20
            </code>
          </div>
        </div>
        
        <!-- effect() -->
        <div class="concept-card">
          <h3>3️⃣ effect()</h3>
          <div class="demo">
            <p>Count: <strong>{{ effectCounter() }}</strong></p>
            <p>Effect ran: <strong>{{ effectRunCount() }}</strong> times</p>
            <button (click)="incrementEffectCounter()">Increment</button>
          </div>
          <div class="code-block">
            <code>
              effect(() =&gt; {{'{'}}
                // Runs when any signal inside changes<br>
                console.log('Count:', this.count());<br>
                <br>
                // Good for: logging, localStorage,<br>
                // DOM manipulation, API calls<br>
              {{'}'}});
            </code>
          </div>
        </div>
        
        <!-- untracked() -->
        <div class="concept-card">
          <h3>4️⃣ untracked()</h3>
          <div class="demo">
            <p>Tracked: <strong>{{ trackedSignal() }}</strong></p>
            <p>Untracked: <strong>{{ untrackedValue() }}</strong></p>
            <button (click)="incrementTracked()">Tracked++</button>
            <button (click)="incrementUntracked()">Untracked++</button>
          </div>
          <div class="code-block">
            <code>
              effect(() =&gt; {{'{'}}
                // This will trigger effect<br>
                const tracked = this.trackedSignal();<br><br>
                // This will NOT trigger effect<br>
                const value = untracked(<br>
                  () =&gt; this.otherSignal()<br>
                );<br>
              {{'}'}});
            </code>
          </div>
        </div>
      </div>
      
      <div class="comparison-section">
        <h3>⚖️ Signals vs Observables</h3>
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Signals</th>
              <th>Observables (RxJS)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sync/Async</td>
              <td>✅ Synchronous</td>
              <td>⏳ Asynchronous</td>
            </tr>
            <tr>
              <td>Current Value</td>
              <td>✅ Always available</td>
              <td>❌ Need BehaviorSubject</td>
            </tr>
            <tr>
              <td>Subscription</td>
              <td>✅ No manual subscribe</td>
              <td>⚠️ Must subscribe/unsubscribe</td>
            </tr>
            <tr>
              <td>Memory Leaks</td>
              <td>✅ Auto cleanup</td>
              <td>⚠️ Must unsubscribe</td>
            </tr>
            <tr>
              <td>Learning Curve</td>
              <td>✅ Simple</td>
              <td>⚠️ Complex operators</td>
            </tr>
            <tr>
              <td>Use Case</td>
              <td>UI State</td>
              <td>Async streams, HTTP</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="best-practices">
        <h3>✨ Best Practices</h3>
        <div class="practice-list">
          <div class="practice">
            <span class="icon">✅</span>
            <div>
              <strong>Use computed() for derived state</strong>
              <p>Never manually calculate values that can be derived from signals</p>
            </div>
          </div>
          <div class="practice">
            <span class="icon">✅</span>
            <div>
              <strong>Use update() over set() when possible</strong>
              <p>update() ensures you're working with the latest value</p>
            </div>
          </div>
          <div class="practice">
            <span class="icon">✅</span>
            <div>
              <strong>Keep effects side-effect only</strong>
              <p>Don't modify other signals inside effects (can cause loops)</p>
            </div>
          </div>
          <div class="practice">
            <span class="icon">⚠️</span>
            <div>
              <strong>Avoid reading signals unnecessarily</strong>
              <p>Each read in a computed/effect creates a dependency</p>
            </div>
          </div>
          <div class="practice">
            <span class="icon">✅</span>
            <div>
              <strong>Use untracked() when needed</strong>
              <p>Prevent unnecessary effect triggers for non-reactive reads</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .basics-container {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      padding: 2rem;
      border-radius: 16px;
      color: white;
      margin-bottom: 2rem;
    }
    h2 { margin-top: 0; }
    .description { opacity: 0.9; margin-bottom: 1.5rem; }
    .concepts-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
    .concept-card {
      background: rgba(255,255,255,0.15);
      padding: 1rem;
      border-radius: 12px;
    }
    .concept-card h3 { margin-top: 0; }
    .demo {
      background: rgba(0,0,0,0.1);
      padding: 0.75rem;
      border-radius: 8px;
      margin-bottom: 1rem;
    }
    .demo p { margin: 0.25rem 0; }
    .demo button {
      margin: 0.25rem 0.25rem 0 0;
      padding: 0.25rem 0.5rem;
      border: none;
      border-radius: 4px;
      background: rgba(255,255,255,0.2);
      color: white;
      cursor: pointer;
    }
    .demo button:hover { background: rgba(255,255,255,0.3); }
    .code-block {
      background: rgba(0,0,0,0.3);
      padding: 0.75rem;
      border-radius: 8px;
      font-size: 0.75rem;
    }
    .code-block code { font-family: 'Consolas', monospace; line-height: 1.4; }
    .comparison-section {
      background: rgba(255,255,255,0.1);
      padding: 1rem;
      border-radius: 12px;
      margin-bottom: 1rem;
    }
    .comparison-section h3 { margin-top: 0; }
    table { width: 100%; border-collapse: collapse; }
    th, td {
      padding: 0.5rem;
      text-align: left;
      border-bottom: 1px solid rgba(255,255,255,0.2);
    }
    th { background: rgba(0,0,0,0.1); }
    .best-practices {
      background: rgba(0,0,0,0.2);
      padding: 1rem;
      border-radius: 12px;
    }
    .best-practices h3 { margin-top: 0; }
    .practice-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .practice {
      display: flex;
      gap: 0.75rem;
      background: rgba(255,255,255,0.1);
      padding: 0.75rem;
      border-radius: 8px;
    }
    .practice .icon { font-size: 1.25rem; }
    .practice p { margin: 0.25rem 0 0; font-size: 0.85rem; opacity: 0.8; }
    @media (max-width: 768px) {
      .concepts-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class SignalBasicsComponent {
  // Demo 1: Basic signal
  basicSignal = signal('Click a button!');
  
  // Demo 2: Computed
  numA = signal(5);
  numB = signal(10);
  sum = computed(() => this.numA() + this.numB());
  
  // Demo 3: Effect
  effectCounter = signal(0);
  effectRunCount = signal(0);
  
  // Demo 4: Untracked
  trackedSignal = signal(0);
  untrackedSignal = signal(0);
  untrackedValue = signal(0);
  
  constructor() {
    // Effect demo
    effect(() => {
      const count = this.effectCounter();
      this.effectRunCount.update(v => v + 1);
      console.log(`🔔 Effect Demo: Counter is ${count}`);
    });
    
    // Untracked demo - only runs when trackedSignal changes
    effect(() => {
      const tracked = this.trackedSignal();
      const untracked_val = untracked(() => this.untrackedSignal());
      this.untrackedValue.set(untracked_val);
      console.log(`📍 Tracked: ${tracked}, Untracked read: ${untracked_val}`);
    });
  }

  // Methods for template bindings
  incrementA() {
    this.numA.update(v => v + 1);
  }

  incrementB() {
    this.numB.update(v => v + 1);
  }

  incrementEffectCounter() {
    this.effectCounter.update(v => v + 1);
  }

  incrementTracked() {
    this.trackedSignal.update(v => v + 1);
  }

  incrementUntracked() {
    this.untrackedSignal.update(v => v + 1);
  }
}
