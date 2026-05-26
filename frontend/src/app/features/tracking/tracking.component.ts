import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="tracking-node-card">
      <div class="header">
        <h2>Live Courier Dispatch Node Tracker</h2>
        <span class="order-id">ID Reference: #{{ orderId }}</span>
      </div>

      <div class="status-tracker-rail">
        <div class="step" [class.done]="currentStepIndex() >= 0"><span>✓</span><p>Placed</p></div>
        <div class="step" [class.done]="currentStepIndex() >= 1"><span>✓</span><p>Preparing</p></div>
        <div class="step" [class.done]="currentStepIndex() >= 2"><span>✓</span><p>In Transit</p></div>
        <div class="step" [class.done]="currentStepIndex() >= 3"><span>✓</span><p>Arrived</p></div>
      </div>

      <div class="status-callout">
        <p class="label">Current Logistics Status Descriptor:</p>
        <h3 class="live-status">{{ pipelineStates[currentStepIndex()] }}</h3>
      </div>

      <button routerLink="/orders" class="history-nav-btn">Return to Full Orders Overview</button>
    </div>
  `,
  styles: [`
    .tracking-node-card { max-width: 650px; margin: 2rem auto; background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2.5rem; border-bottom: 2px solid #f1f5f9; padding-bottom: 1rem; }
    .order-id { font-family: monospace; background: #e2e8f0; padding: 4px 8px; border-radius: 4px; font-weight: bold; }
    
    .status-tracker-rail { display: flex; justify-content: space-between; position: relative; margin-bottom: 3rem; }
    .step { text-align: center; flex: 1; position: relative; opacity: 0.35; transition: opacity 0.4s; }
    .step.done { opacity: 1; color: #3b82f6; font-weight: bold; }
    .step span { display: inline-block; width: 32px; height: 32px; line-height: 32px; background: #cbd5e1; border-radius: 50%; color: white; margin-bottom: 0.5rem; }
    .step.done span { background: #3b82f6; }
    
    .status-callout { background: #eff6ff; padding: 1.5rem; border-radius: 8px; text-align: center; margin-bottom: 2rem; }
    .status-callout .label { margin: 0; font-size: 0.85rem; color: #64748b; }
    .live-status { margin: 0.5rem 0 0 0; font-size: 1.75rem; color: #1e3a8a; }
    .history-nav-btn { display: block; text-align: center; width: 100%; border: 1px solid #cbd5e1; background: #fff; padding: 0.75rem; border-radius: 6px; cursor: pointer; text-decoration: none; color: #475569; font-weight: 600;}
  `]
})
export class TrackingComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  orderId = '';
  
  pipelineStates = ['Placed', 'Preparing', 'Out for Delivery', 'Delivered'];
  currentStepIndex = signal(0);
  private timerRef: any;

  ngOnInit() {
    this.orderId = this.route.snapshot.paramMap.get('id') || 'UNKNOWN';
    
    // Auto-advance stages every 5 seconds to simulate backend order updates
    this.timerRef = setInterval(() => {
      if (this.currentStepIndex() < this.pipelineStates.length - 1) {
        this.currentStepIndex.update(n => n + 1);
        this.syncLocalStatus();
      } else {
        clearInterval(this.timerRef);
      }
    }, 5000);
  }

  private syncLocalStatus() {
    const existingOrders: any[] = JSON.parse(localStorage.getItem('orders') || '[]');
    const currentIdx = existingOrders.findIndex(o => o.id === this.orderId);
    if (currentIdx > -1) {
      existingOrders[currentIdx].status = this.pipelineStates[this.currentStepIndex()];
      localStorage.setItem('orders', JSON.stringify(existingOrders));
    }
  }

  ngOnDestroy() {
    if (this.timerRef) clearInterval(this.timerRef);
  }
}