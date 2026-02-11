import { Component, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

interface UserForm {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  subscribe: boolean;
}

@Component({
  selector: 'app-signal-forms',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  template: `
    <div class="form-container">
      <h2>📝 Signal Reactive Forms Component</h2>
      <p class="description">
        This demonstrates using <strong>signals</strong> with form inputs for reactive form handling.
      </p>
      
      <div class="form-grid">
        <div class="form-section">
          <h3>Input Form</h3>
          
          <div class="form-group">
            <label>First Name:</label>
            <input 
              type="text" 
              [value]="firstName()" 
              (input)="firstName.set($any($event.target).value)"
              placeholder="Enter first name"
            />
          </div>
          
          <div class="form-group">
            <label>Last Name:</label>
            <input 
              type="text" 
              [value]="lastName()" 
              (input)="lastName.set($any($event.target).value)"
              placeholder="Enter last name"
            />
          </div>
          
          <div class="form-group">
            <label>Email:</label>
            <input 
              type="email" 
              [value]="email()" 
              (input)="email.set($any($event.target).value)"
              placeholder="Enter email"
            />
            @if (!isValidEmail()) {
              <span class="error">Invalid email format</span>
            }
          </div>
          
          <div class="form-group">
            <label>Age:</label>
            <input 
              type="number" 
              [value]="age()" 
              (input)="age.set(+$any($event.target).value)"
              min="0"
              max="120"
            />
            @if (!isValidAge()) {
              <span class="error">Age must be between 1 and 120</span>
            }
          </div>
          
          <div class="form-group checkbox">
            <label>
              <input 
                type="checkbox" 
                [checked]="subscribe()" 
                (change)="subscribe.set($any($event.target).checked)"
              />
              Subscribe to newsletter
            </label>
          </div>
          
          <div class="button-group">
            <button 
              class="btn submit" 
              [disabled]="!isFormValid()"
              (click)="submitForm()"
            >
              ✅ Submit
            </button>
            <button class="btn reset" (click)="resetForm()">🔄 Reset</button>
          </div>
        </div>
        
        <div class="preview-section">
          <h3>Live Preview (Computed Signals)</h3>
          
          <div class="preview-card">
            <div class="avatar">{{ initials() }}</div>
            <h4>{{ fullName() || 'Your Name' }}</h4>
            <p class="email-preview">{{ email() || 'your@email.com' }}</p>
            <p class="age-preview">Age: {{ age() || 'N/A' }}</p>
            <p class="subscribe-status" [class.subscribed]="subscribe()">
              {{ subscribe() ? '✅ Subscribed' : '❌ Not Subscribed' }}
            </p>
          </div>
          
          <div class="validation-status">
            <h4>Form Validation Status</h4>
            <div class="status-item" [class.valid]="firstName().length > 0">
              First Name: {{ firstName().length > 0 ? '✅' : '❌' }}
            </div>
            <div class="status-item" [class.valid]="lastName().length > 0">
              Last Name: {{ lastName().length > 0 ? '✅' : '❌' }}
            </div>
            <div class="status-item" [class.valid]="isValidEmail()">
              Email: {{ isValidEmail() ? '✅' : '❌' }}
            </div>
            <div class="status-item" [class.valid]="isValidAge()">
              Age: {{ isValidAge() ? '✅' : '❌' }}
            </div>
            <div class="status-item overall" [class.valid]="isFormValid()">
              <strong>Overall: {{ isFormValid() ? '✅ Valid' : '❌ Invalid' }}</strong>
            </div>
          </div>
        </div>
      </div>
      
      @if (submittedData()) {
        <div class="submitted-data">
          <h3>📤 Submitted Data:</h3>
          <pre>{{ submittedData() | json }}</pre>
        </div>
      }
      
      <div class="code-explanation">
        <h3>📝 Interview Key Points:</h3>
        <ul>
          <li><strong>Two-way binding with signals</strong> - Using [value] and (input) to bind signals to form inputs</li>
          <li><strong>Computed for validation</strong> - isValidEmail(), isValidAge(), isFormValid() derive validation state</li>
          <li><strong>Reactive UI updates</strong> - Preview updates instantly without manual change detection</li>
          <li><strong>signal.set()</strong> - Directly set new values from input events</li>
          <li><strong>No Zone.js needed</strong> - Signals work with zoneless change detection</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .form-container {
      background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
      padding: 2rem;
      border-radius: 16px;
      color: white;
      margin-bottom: 2rem;
    }
    h2 { margin-top: 0; }
    .description { opacity: 0.9; margin-bottom: 1.5rem; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    .form-section, .preview-section {
      background: rgba(255,255,255,0.1);
      padding: 1.5rem;
      border-radius: 12px;
    }
    h3 { margin-top: 0; color: white; }
    .form-group { margin-bottom: 1rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; }
    .form-group input[type="text"],
    .form-group input[type="email"],
    .form-group input[type="number"] {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid rgba(255,255,255,0.3);
      border-radius: 8px;
      font-size: 1rem;
      background: rgba(255,255,255,0.9);
      box-sizing: border-box;
    }
    .form-group input:focus { outline: none; border-color: white; }
    .form-group.checkbox label { display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
    .form-group.checkbox input { width: auto; }
    .error { color: #ffeb3b; font-size: 0.85rem; margin-top: 0.25rem; display: block; }
    .button-group { display: flex; gap: 1rem; margin-top: 1.5rem; }
    .btn { padding: 0.75rem 1.5rem; font-size: 1rem; border: none; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
    .btn:hover:not(:disabled) { transform: translateY(-2px); }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn.submit { background: #4CAF50; color: white; }
    .btn.reset { background: #FF9800; color: white; }
    .preview-card {
      text-align: center;
      background: rgba(255,255,255,0.15);
      padding: 1.5rem;
      border-radius: 12px;
      margin-bottom: 1rem;
    }
    .avatar {
      width: 80px;
      height: 80px;
      background: white;
      color: #11998e;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: bold;
      margin: 0 auto 1rem;
    }
    .preview-card h4 { margin: 0 0 0.5rem; }
    .email-preview, .age-preview { margin: 0.25rem 0; opacity: 0.9; }
    .subscribe-status { margin-top: 0.5rem; font-weight: 500; }
    .subscribe-status.subscribed { color: #4CAF50; }
    .validation-status { background: rgba(0,0,0,0.1); padding: 1rem; border-radius: 8px; }
    .validation-status h4 { margin-top: 0; }
    .status-item { padding: 0.5rem; margin: 0.25rem 0; background: rgba(255,255,255,0.1); border-radius: 4px; }
    .status-item.valid { background: rgba(76, 175, 80, 0.3); }
    .status-item.overall { margin-top: 0.5rem; }
    .submitted-data {
      background: rgba(0,0,0,0.2);
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
    }
    .submitted-data pre { background: rgba(0,0,0,0.3); padding: 1rem; border-radius: 4px; overflow-x: auto; }
    .code-explanation {
      background: rgba(0,0,0,0.2);
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
    }
    .code-explanation ul { margin: 0; padding-left: 1.5rem; }
    .code-explanation li { margin: 0.5rem 0; }
    @media (max-width: 768px) {
      .form-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class SignalFormsComponent {
  // Form field signals
  firstName = signal('');
  lastName = signal('');
  email = signal('');
  age = signal<number>(0);
  subscribe = signal(false);
  
  // Submitted data signal
  submittedData = signal<UserForm | null>(null);
  
  // Computed signals for derived values
  fullName = computed(() => {
    const first = this.firstName();
    const last = this.lastName();
    return first || last ? `${first} ${last}`.trim() : '';
  });
  
  initials = computed(() => {
    const first = this.firstName();
    const last = this.lastName();
    const firstInitial = first ? first.charAt(0).toUpperCase() : '';
    const lastInitial = last ? last.charAt(0).toUpperCase() : '';
    return firstInitial + lastInitial || '?';
  });
  
  // Validation computed signals
  isValidEmail = computed(() => {
    const emailValue = this.email();
    if (!emailValue) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(emailValue);
  });
  
  isValidAge = computed(() => {
    const ageValue = this.age();
    return ageValue > 0 && ageValue <= 120;
  });
  
  isFormValid = computed(() => {
    return this.firstName().length > 0 &&
           this.lastName().length > 0 &&
           this.isValidEmail() &&
           this.isValidAge();
  });
  
  constructor() {
    // Effect to log form changes
    effect(() => {
      console.log('📝 Form State:', {
        fullName: this.fullName(),
        email: this.email(),
        age: this.age(),
        subscribe: this.subscribe(),
        isValid: this.isFormValid()
      });
    });
  }
  
  submitForm() {
    if (this.isFormValid()) {
      this.submittedData.set({
        firstName: this.firstName(),
        lastName: this.lastName(),
        email: this.email(),
        age: this.age(),
        subscribe: this.subscribe()
      });
    }
  }
  
  resetForm() {
    this.firstName.set('');
    this.lastName.set('');
    this.email.set('');
    this.age.set(0);
    this.subscribe.set(false);
    this.submittedData.set(null);
  }
}
