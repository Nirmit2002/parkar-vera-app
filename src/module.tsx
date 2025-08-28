import { AppPlugin } from '@grafana/data';
import { AppRootProps } from '@grafana/data';
import { ChatbotSettingsPage } from './pages/ChatbotSettingsPage';
import { GlobalInjector } from './components/GlobalInjector';

export const plugin = new AppPlugin<AppRootProps>()
  .setRootPage(ChatbotSettingsPage);

// Initialize the global injector when plugin loads
const globalInjector = GlobalInjector();

// Mount the chatbot when the plugin is loaded
globalInjector.mount();
