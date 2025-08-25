import React, {useCallback, useMemo} from 'react';
import {Article} from '../types/news';
import {ActivityIndicator, FlatList, RefreshControl} from 'react-native';
import {InfoBox} from '../components/InfoBox';
import ArticleCard from './ArticleCard';
import {NewsListProps} from '../types/NewsList';
import {Title} from '../components/CardComponents';

export default React.memo(function NewsList({
  data,
  isLoading,
  isError,
  refetch,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
  isRefetching,
  navigation,
}: NewsListProps) {
  const articles = useMemo(() => {
    return data?.pages.flatMap(page => page.articles) || [];
  }, [data]);

  const renderItem = useCallback(
    ({item}: {item: Article}) => (
      <ArticleCard
        article={item}
        onPress={() => navigation.navigate('Article', {article: item})}
      />
    ),
    [navigation],
  );

  return (
    <FlatList
      data={articles}
      keyExtractor={useCallback(
        (item: Article, index: number) => item.url || `${item.title}-${index}`,
        [],
      )}
      renderItem={renderItem}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching && !isFetchingNextPage}
          onRefresh={refetch}
          tintColor="#fff"
        />
      }
      onEndReachedThreshold={0.5}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      ListFooterComponent={
        isLoading || isFetchingNextPage ? (
          <InfoBox>
            <ActivityIndicator />
          </InfoBox>
        ) : null
      }
      ListEmptyComponent={
        !isLoading && !isError ? (
          <InfoBox>
            <Title>Have't found any news</Title>
          </InfoBox>
        ) : null
      }
    />
  );
});
