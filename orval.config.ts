import { defineConfig } from 'orval';
import { transformSimavehSpec } from './openapi/transform.ts';

export default defineConfig({
  simaveh: {
    input: {
      target: './openapi/simaveh.json',
      override: { transformer: transformSimavehSpec },
    },
    output: {
      mode: 'tags-split',
      target: 'src/api/generated/endpoints',
      schemas: 'src/api/generated/model',
      client: 'angular-query',
      httpClient: 'angular',
      clean: true,
      formatter: 'prettier',
      override: {
        mutator: { path: 'src/api/http.ts', name: 'httpClient' },
        // Encabezado fijo: sin la version ni la descripcion de la API, que si no se repiten en los ~300 archivos
        // generados y un simple cambio de version los modifica a todos. La version vive en openapi/simaveh.json.
        header: () => ['Generado por orval a partir de openapi/simaveh.json. No editar a mano.'],
      },
    },
  },
});
