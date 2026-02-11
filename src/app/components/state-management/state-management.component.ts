import { Component, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

type FilterType = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-state-management',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  template: `
    <div class="state-container">
      <h2>📊 Signal State Management Component</h2>
      <p class="description">
        This demonstrates <strong>signal-based state management</strong> with a Todo application.
      </p>
      
      <div class="todo-app">
        <div class="add-todo">
          <input 
            type="text" 
            [value]="newTodoText()"
            (input)="newTodoText.set($any($event.target).value)"
            (keyup.enter)="addTodo()"
            placeholder="What needs to be done?"
          />
          <button class="btn add" (click)="addTodo()" [disabled]="!newTodoText().trim()">
            ➕ Add
          </button>
        </div>
        
        <div class="filter-buttons">
          <button 
            [class.active]="filter() === 'all'" 
            (click)="filter.set('all')"
          >
            All ({{ todos().length }})
          </button>
          <button 
            [class.active]="filter() === 'active'" 
            (click)="filter.set('active')"
          >
            Active ({{ activeCount() }})
          </button>
          <button 
            [class.active]="filter() === 'completed'" 
            (click)="filter.set('completed')"
          >
            Completed ({{ completedCount() }})
          </button>
        </div>
        
        <div class="todo-list">
          @for (todo of filteredTodos(); track todo.id) {
            <div class="todo-item" [class.completed]="todo.completed">
              <input 
                type="checkbox" 
                [checked]="todo.completed"
                (change)="toggleTodo(todo.id)"
              />
              <span class="todo-text">{{ todo.text }}</span>
              <button class="delete-btn" (click)="deleteTodo(todo.id)">🗑️</button>
            </div>
          } @empty {
            <div class="empty-state">
              @switch (filter()) {
                @case ('all') {
                  <p>No todos yet. Add one above! ☝️</p>
                }
                @case ('active') {
                  <p>No active todos! Great job! 🎉</p>
                }
                @case ('completed') {
                  <p>No completed todos yet. Get to work! 💪</p>
                }
              }
            </div>
          }
        </div>
        
        @if (todos().length > 0) {
          <div class="todo-actions">
            <button class="btn" (click)="markAllComplete()">✅ Mark All Complete</button>
            <button class="btn" (click)="clearCompleted()" [disabled]="completedCount() === 0">
              🧹 Clear Completed
            </button>
          </div>
        }
        
        <div class="stats-section">
          <h3>📈 Statistics (Computed Signals)</h3>
          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-value">{{ todos().length }}</span>
              <span class="stat-label">Total</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ activeCount() }}</span>
              <span class="stat-label">Active</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ completedCount() }}</span>
              <span class="stat-label">Completed</span>
            </div>
            <div class="stat-card">
              <span class="stat-value">{{ completionPercentage() }}%</span>
              <span class="stat-label">Progress</span>
            </div>
          </div>
          
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="completionPercentage()"></div>
          </div>
        </div>
      </div>
      
      <div class="state-visualization">
        <h3>🔍 State Visualization</h3>
        <pre>{{ stateSnapshot() | json }}</pre>
      </div>
      
      <div class="code-explanation">
        <h3>📝 Interview Key Points:</h3>
        <ul>
          <li><strong>Centralized State</strong> - All state in signals (todos, filter, newTodoText)</li>
          <li><strong>Derived State with computed()</strong> - filteredTodos, counts, percentage auto-update</li>
          <li><strong>Immutable Updates</strong> - Using .update() with spread operator for arrays</li>
          <li><strong>signal.update()</strong> - Preferred for updates based on current value</li>
          <li><strong>effect() for Side Effects</strong> - Logging, localStorage sync, etc.</li>
          <li><strong>Track by ID</strong> - Using &#64;for with track for efficient rendering</li>
          <li><strong>No External Library</strong> - Pure Angular signals for state management</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .state-container {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      padding: 2rem;
      border-radius: 16px;
      color: white;
      margin-bottom: 2rem;
    }
    h2 { margin-top: 0; }
    .description { opacity: 0.9; margin-bottom: 1.5rem; }
    .todo-app {
      background: rgba(255,255,255,0.1);
      padding: 1.5rem;
      border-radius: 12px;
    }
    .add-todo {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .add-todo input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 2px solid rgba(255,255,255,0.3);
      border-radius: 8px;
      font-size: 1rem;
      background: rgba(255,255,255,0.9);
    }
    .add-todo input:focus { outline: none; border-color: white; }
    .btn { padding: 0.75rem 1.5rem; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; transition: all 0.2s; background: rgba(255,255,255,0.2); color: white; }
    .btn:hover:not(:disabled) { background: rgba(255,255,255,0.3); transform: translateY(-2px); }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn.add { background: #4CAF50; }
    .filter-buttons {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    .filter-buttons button {
      padding: 0.5rem 1rem;
      border: 2px solid rgba(255,255,255,0.3);
      background: transparent;
      color: white;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .filter-buttons button:hover { background: rgba(255,255,255,0.1); }
    .filter-buttons button.active { background: white; color: #f5576c; }
    .todo-list {
      max-height: 300px;
      overflow-y: auto;
      margin-bottom: 1rem;
    }
    .todo-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: rgba(255,255,255,0.15);
      border-radius: 8px;
      margin-bottom: 0.5rem;
      transition: all 0.2s;
    }
    .todo-item:hover { background: rgba(255,255,255,0.25); }
    .todo-item.completed { opacity: 0.7; }
    .todo-item.completed .todo-text { text-decoration: line-through; }
    .todo-item input[type="checkbox"] { width: 20px; height: 20px; cursor: pointer; }
    .todo-text { flex: 1; }
    .delete-btn { background: transparent; border: none; cursor: pointer; font-size: 1.2rem; opacity: 0.6; transition: opacity 0.2s; }
    .delete-btn:hover { opacity: 1; }
    .empty-state { text-align: center; padding: 2rem; opacity: 0.8; }
    .todo-actions { display: flex; gap: 1rem; margin-top: 1rem; }
    .stats-section {
      margin-top: 1.5rem;
      background: rgba(0,0,0,0.1);
      padding: 1rem;
      border-radius: 8px;
    }
    .stats-section h3 { margin-top: 0; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1rem; }
    .stat-card {
      background: rgba(255,255,255,0.15);
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }
    .stat-value { display: block; font-size: 2rem; font-weight: bold; }
    .stat-label { font-size: 0.85rem; opacity: 0.8; }
    .progress-bar {
      height: 8px;
      background: rgba(0,0,0,0.2);
      border-radius: 4px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      background: #4CAF50;
      transition: width 0.3s ease;
    }
    .state-visualization {
      margin-top: 1rem;
      background: rgba(0,0,0,0.2);
      padding: 1rem;
      border-radius: 8px;
    }
    .state-visualization h3 { margin-top: 0; }
    .state-visualization pre {
      background: rgba(0,0,0,0.3);
      padding: 1rem;
      border-radius: 4px;
      overflow-x: auto;
      font-size: 0.85rem;
      max-height: 200px;
    }
    .code-explanation {
      background: rgba(0,0,0,0.2);
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
    }
    .code-explanation ul { margin: 0; padding-left: 1.5rem; }
    .code-explanation li { margin: 0.5rem 0; }
    @media (max-width: 768px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class StateManagementComponent {
  // State signals
  todos = signal<Todo[]>([
    { id: 1, text: 'Learn Angular Signals', completed: true, createdAt: new Date() },
    { id: 2, text: 'Build Signal-based App', completed: false, createdAt: new Date() },
    { id: 3, text: 'Master computed() and effect()', completed: false, createdAt: new Date() },
  ]);
  
  filter = signal<FilterType>('all');
  newTodoText = signal('');
  
  // Computed signals for derived state
  filteredTodos = computed(() => {
    const currentFilter = this.filter();
    const allTodos = this.todos();
    
    switch (currentFilter) {
      case 'active':
        return allTodos.filter(todo => !todo.completed);
      case 'completed':
        return allTodos.filter(todo => todo.completed);
      default:
        return allTodos;
    }
  });
  
  activeCount = computed(() => 
    this.todos().filter(todo => !todo.completed).length
  );
  
  completedCount = computed(() => 
    this.todos().filter(todo => todo.completed).length
  );
  
  completionPercentage = computed(() => {
    const total = this.todos().length;
    if (total === 0) return 0;
    return Math.round((this.completedCount() / total) * 100);
  });
  
  // State snapshot for visualization
  stateSnapshot = computed(() => ({
    totalTodos: this.todos().length,
    activeCount: this.activeCount(),
    completedCount: this.completedCount(),
    completionPercentage: this.completionPercentage(),
    currentFilter: this.filter(),
    todos: this.todos()
  }));
  
  private nextId = 4;
  
  constructor() {
    // Effect for logging state changes
    effect(() => {
      console.log('📊 State Updated:', {
        totalTodos: this.todos().length,
        filter: this.filter(),
        completionPercentage: this.completionPercentage() + '%'
      });
    });
  }
  
  addTodo() {
    const text = this.newTodoText().trim();
    if (!text) return;
    
    this.todos.update(todos => [
      ...todos,
      {
        id: this.nextId++,
        text,
        completed: false,
        createdAt: new Date()
      }
    ]);
    
    this.newTodoText.set('');
  }
  
  toggleTodo(id: number) {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }
  
  deleteTodo(id: number) {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
  }
  
  markAllComplete() {
    this.todos.update(todos =>
      todos.map(todo => ({ ...todo, completed: true }))
    );
  }
  
  clearCompleted() {
    this.todos.update(todos => todos.filter(todo => !todo.completed));
  }
}
