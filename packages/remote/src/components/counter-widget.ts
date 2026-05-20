import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';

@customElement('counter-widget')
export class CounterWidget extends LitElement {
  static styles = css`
    :host { display: block; }

    .widget {
      background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%);
      border-radius: 12px;
      padding: 1.5rem;
      color: white;
      min-width: 200px;
      user-select: none;
    }

    .label {
      font-size: 0.8rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      opacity: 0.8;
      margin-bottom: 0.5rem;
    }

    .count {
      font-size: 3rem;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 1.25rem;
    }

    .controls {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    button {
      background: rgba(255 255 255 / 0.18);
      border: 1px solid rgba(255 255 255 / 0.35);
      color: white;
      border-radius: 6px;
      padding: 0.375rem 0.875rem;
      font-size: 1.25rem;
      line-height: 1;
      cursor: pointer;
      transition: background 0.15s;
    }

    button:hover { background: rgba(255 255 255 / 0.32); }
    button:active { background: rgba(255 255 255 / 0.45); }

    .reset {
      font-size: 0.75rem;
      padding: 0.375rem 0.75rem;
      margin-left: auto;
      opacity: 0.75;
    }

    .reset:hover { opacity: 1; }
  `;

  @state() private _count = 0;

  private _inc() { this._count++; }
  private _dec() { if (this._count > 0) this._count--; }
  private _reset() { this._count = 0; }

  render() {
    return html`
      <div class="widget">
        <div class="label">Counter</div>
        <div class="count">${this._count}</div>
        <div class="controls">
          <button aria-label="Decrement" @click=${this._dec}>−</button>
          <button aria-label="Increment" @click=${this._inc}>+</button>
          <button class="reset" @click=${this._reset}>Reset</button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'counter-widget': CounterWidget;
  }
}
