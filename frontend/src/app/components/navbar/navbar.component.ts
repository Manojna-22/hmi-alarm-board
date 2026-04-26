import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-brand">
        <span class="brand-icon">⚡</span>
        <span class="brand-text">HMI Alarm Board</span>
        <span class="brand-badge">LIVE</span>
      </div>
      <div class="navbar-links">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">
          <span class="nav-icon">📊</span> Dashboard
        </a>
      </div>
      <div class="navbar-status">
        <span class="status-dot"></span>
        <span class="status-text">System Online</span>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      height: 64px;
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      padding: 0 2rem;
      gap: 2rem;
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-weight: 700;
      font-size: 1.1rem;
      color: var(--text-primary);
    }
    .brand-icon { font-size: 1.4rem; }
    .brand-badge {
      background: var(--color-critical);
      color: white;
      font-size: 0.65rem;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      letter-spacing: 0.1em;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }
    .navbar-links { display: flex; gap: 0.5rem; flex: 1; }
    .nav-link {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      color: var(--text-secondary);
      text-decoration: none;
      font-weight: 500;
      font-size: 0.9rem;
      transition: all 0.2s;
    }
    .nav-link:hover, .nav-link.active {
      background: var(--bg-hover);
      color: var(--color-accent);
    }
    .navbar-status {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-left: auto;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--color-low);
      animation: pulse 2s infinite;
    }
    .status-text {
      font-size: 0.8rem;
      color: var(--text-secondary);
    }
  `]
})
export class NavbarComponent {}
