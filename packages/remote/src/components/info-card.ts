import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('info-card')
export class InfoCard extends LitElement {
  static styles = css`
    :host { display: block; }

    .card {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 1.5rem;
      min-width: 160px;
      transition: box-shadow 0.15s;
    }

    .card:hover {
      box-shadow: 0 4px 12px rgba(0 0 0 / 0.08);
    }

    .title {
      font-size: 0.8rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #6b7280;
      margin-bottom: 0.5rem;
    }

    .value {
      font-size: 2rem;
      font-weight: 700;
      color: #111827;
      line-height: 1;
    }

    .label {
      font-size: 0.75rem;
      color: #9ca3af;
      margin-top: 0.25rem;
    }
  `;

  @property() title = '';
  @property() value = '0';
  @property() label = '';

  render() {
    return html`
      <div class="card">
        <div class="title">${this.title}</div>
        <div class="value">${this.value}</div>
        <div class="label">${this.label}</div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'info-card': InfoCard;
  }
}
