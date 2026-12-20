import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow-condensed/latin-500.css';
import '@fontsource/barlow-condensed/latin-600.css';
import './styles/base.css';
import { VueQueryPlugin } from '@tanstack/vue-query';
import { createApp } from 'vue';
import App from './app/App.vue';
import { queryClient } from './app/query-client';
import { router } from './app/router';
import { escucharModoDeOtrasPestanas } from './core/color-scheme';
import { escucharPuntero } from './shared/forms/formulario';

// Escuchas de toda la vida de la pagina: no se quitan.
escucharPuntero();
escucharModoDeOtrasPestanas();

createApp(App).use(VueQueryPlugin, { queryClient }).use(router).mount('#app');
