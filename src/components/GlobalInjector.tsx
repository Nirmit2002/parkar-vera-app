import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChatbotIcon } from './Chatbot/ChatbotIcon';

class ChatbotInjector {
  private root: ReactDOM.Root | null = null;
  private container: HTMLDivElement | null = null;
  private mounted = false;

  constructor() {
    // Listen for page changes in Grafana
    this.setupNavigationListener();
  }

  private setupNavigationListener() {
    // Listen for Grafana page changes
    const observer = new MutationObserver(() => {
      if (!this.mounted) {
        this.mount();
      }
    });

    // Start observing when DOM is ready
    if (document.readyState === 'complete') {
      observer.observe(document.body, { childList: true, subtree: true });
      this.mount();
    } else {
      window.addEventListener('load', () => {
        observer.observe(document.body, { childList: true, subtree: true });
        this.mount();
      });
    }

    // Also listen for route changes (Grafana uses client-side routing)
    window.addEventListener('popstate', () => {
      setTimeout(() => this.mount(), 100);
    });

    // Listen for pushstate/replacestate (for SPA navigation)
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;
    const self = this;

    history.pushState = function(data: any, unused: string, url?: string | URL | null) {
      originalPushState.call(history, data, unused, url);
      setTimeout(() => self.mount(), 100);
    };

    history.replaceState = function(data: any, unused: string, url?: string | URL | null) {
      originalReplaceState.call(history, data, unused, url);
      setTimeout(() => self.mount(), 100);
    };
  }

  public mount() {
    // Don't mount on login page
    if (window.location.pathname.includes('login')) {
      return;
    }

    // Check if already mounted
    if (this.mounted && this.container && document.body.contains(this.container)) {
      return;
    }

    // Remove existing container if it exists
    const existing = document.getElementById('parkar-chatbot-root');
    if (existing) {
      existing.remove();
    }

    // Create new container
    this.container = document.createElement('div');
    this.container.id = 'parkar-chatbot-root';
    document.body.appendChild(this.container);

    // Create React root and render
    this.root = ReactDOM.createRoot(this.container);
    this.root.render(<ChatbotIcon />);
    
    this.mounted = true;
  }

  public unmount() {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
    
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
      this.container = null;
    }
    
    this.mounted = false;
  }
}

// Create global instance
const globalInjector = new ChatbotInjector();

// Export for backwards compatibility
export const GlobalInjector = () => {
  return globalInjector;
};
