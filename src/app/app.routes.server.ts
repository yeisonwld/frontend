import { RenderMode, ServerRoute } from '@angular/ssr';
import { CatService } from './services/cat.service';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'breeds/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      // Retornar algunos IDs de ejemplo para prerendering
      return [
        { id: 'abys' },
        { id: 'aege' },
        { id: 'abob' },
        { id: 'acur' },
        { id: 'asho' }
      ];
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
