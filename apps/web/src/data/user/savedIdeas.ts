export interface SavedIdea {
  id: string;
  title: string;
  source?: string;
  contentType?: string;
  rating?: number;
}

export function getSavedIdeas(): SavedIdea[] {
  return [
    {
      id: '1',
      title: 'Как нейросети меняют фриланс в 2026',
      source: 'https://youtube.com/watch?v=example1',
      contentType: 'видео',
      rating: 5,
    },
    {
      id: '2',
      title: 'Ленивый вайб-кодинг: путь к MVP за вечер',
      source: 'https://telegram.org/example-channel/123',
      contentType: 'пост',
      rating: 4,
    },
  ];
}