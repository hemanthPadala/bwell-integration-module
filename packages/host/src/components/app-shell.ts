import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import './app-nav';

@customElement('app-shell')
export class AppShell extends LitElement {
  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
    }

    .layout {
      display: grid;
      grid-template-rows: 60px 1fr;
      min-height: 100vh;
    }

    main {
      padding: 2rem 1.75rem;
      max-width: 1200px;
      width: 100%;
      margin: 0 auto;
    }

    .page-title {
      font-size: 1.375rem;
      font-weight: 600;
      color: #111827;
      margin-bottom: 1.5rem;
    }

    .widgets {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .status {
      font-size: 0.875rem;
      padding: 0.75rem 1rem;
      border-radius: 8px;
    }

    .status--loading {
      color: #6b7280;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
    }

    .status--error {
      color: #dc2626;
      background: #fef2f2;
      border: 1px solid #fecaca;
    }
  `;

  @state() private _loaded = false;
  @state() private _error = '';

  override async connectedCallback() {
    super.connectedCallback();
    await this._loadRemotes();
  }

  private async _loadRemotes() {
    try {
      await Promise.all([
        import('remote/CounterWidget'),
        import('remote/InfoCard'),
      ]);
      this._loaded = true;
    } catch (err) {
      this._error = err instanceof Error ? err.message : String(err);
    }
  }

  private _renderWidgets() {
    if (this._error) {
      return html`
        <p class="status status--error">
          Failed to load remote widgets: ${this._error}
        </p>
      `;
    }
    if (!this._loaded) {
      return html`<p class="status status--loading">Loading widgets…</p>`;
    }
    return html`
      <div class="widgets">
        <counter-widget></counter-widget>
        <info-card title="Active Users"    value="1,284" label="this month"></info-card>
        <info-card title="Health Records"  value="8,491" label="processed"></info-card>
        <info-card title="Integrations"    value="12"    label="connected"></info-card>
      </div>
    `;
  }

  override render() {
    return html`
      <div class="layout">
        <app-nav></app-nav>
        <main>
          <h1 class="page-title">Dashboard</h1>
          ${this._renderWidgets()}
        </main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-shell': AppShell;
  }
}
