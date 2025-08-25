import {useInfiniteQuery} from '@tanstack/react-query';
import {api} from './client';
import type {NewsResponse} from '../types/news';

export async function getTopHeadlines(params: {
  country?: string;
  page?: number;
  pageSize?: number;
  q?: string;
  category?: string | null;
}) {
  const q = params.q?.trim();
  const category = params.category?.trim() ?? undefined;
  const {data} = await api.get<NewsResponse>('/top-headlines', {
    params: {
      country: params.country ?? 'us',
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 10,
      q: q ? q : undefined,
      category,
    },
  });
  return data;
}

export function useTopHeadlinesInfinite(
  country = 'us',
  options?: {
    q?: string;
    category?: string | null;
  },
) {
  return useInfiniteQuery({
    queryKey: ['topHeadlines', country, options?.q, options?.category],
    enabled: !!country, // Запрос выполняется только если country задан
    queryFn: async ({pageParam = 1}) =>
      getTopHeadlines({
        country,
        q: options?.q,
        category: options?.category,
        page: pageParam,
        pageSize: 10,
      }),
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((acc, p) => acc + p.articles.length, 0);
      if (loaded < lastPage.totalResults && lastPage.articles.length > 0) {
        return allPages.length + 1; // следующая страница
      }
      return undefined; // конец
    },
    initialPageParam: 1,
  });
}
