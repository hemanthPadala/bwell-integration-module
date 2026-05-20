import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('app-nav')
export class AppNav extends LitElement {
  static styles = css`
    :host { display: block; }

    nav {
      height: 60px;
      background: white;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      align-items: center;
      padding: 0 1.75rem;
      gap: 0.25rem;
    }

    .brand {
      font-size: 1.125rem;
      font-weight: 700;
      color: #7c3aed;
      letter-spacing: -0.02em;
      margin-right: auto;
    }

    a {
      text-decoration: none;
      font-size: 0.875rem;
      color: #6b7280;
      padding: 0.4rem 0.75rem;
      border-radius: 6px;
      transition: color 0.12s, background 0.12s;
    }

    a:hover {
      color: #111827;
      background: #f3f4f6;
    }

    a[aria-current] {
      color: #7c3aed;
      background: #f5f3ff;
    }
  `;

  render() {
    return html`
      <nav>
        <span class="brand">BWell</span>
        <a href="#" aria-current="true">Dashboard</a>
        <a href="#">Integrations</a>
        <a href="#">Records</a>
        <a href="#">Settings</a>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-nav': AppNav;
  }
}
