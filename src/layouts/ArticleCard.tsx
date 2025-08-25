import React from 'react';
import {formatDateTime} from '../utils/date';
import {ArticleCardProps} from '../types/ArticleCard';
import {Card, Cover, Body, Title, Meta} from '../components/CardComponents';

const FALLBACK = {uri: 'https://via.placeholder.com/600x400?text=No+Image'};

export default function ArticleCard({article, onPress}: ArticleCardProps) {
  const img = article.urlToImage ? {uri: article.urlToImage} : FALLBACK;
  return (
    <Card onPress={onPress} activeOpacity={0.85}>
      <Cover source={img} resizeMode="cover" />
      <Body>
        <Title numberOfLines={2}>{article.title}</Title>
        <Meta>
          {article.source?.name ?? 'Неизвестный источник'} •{' '}
          {formatDateTime(article.publishedAt)}
        </Meta>
      </Body>
    </Card>
  );
}
