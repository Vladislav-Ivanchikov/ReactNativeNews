import React, {useEffect, useMemo} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import {useTopHeadlinesInfinite} from '../api/useTopHeadlines';
import SearchBar from '../layouts/SearchBar';
import CategoryFilter from '../layouts/CategoryFilter';
import NewsList from '../layouts/NewsList';
import {ErrorBox, ErrorText} from '../components/ErrorComponents';
import {Btn, BtnText} from '../components/ButtonComponents';
import {Screen} from '../components/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation}: Props) {
  const [keyword, setKeyword] = React.useState<string>('');
  const [category, setCategory] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState<string>('');

  const {q, effectiveCategory} = useMemo(() => {
    const isPolitics = category === 'politic';
    return {
      q: isPolitics ? 'politic' : searchQuery.trim(),
      effectiveCategory: category && !isPolitics ? category : null,
    };
  }, [searchQuery, category]);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
  } = useTopHeadlinesInfinite('us', {
    q,
    category: effectiveCategory,
  });

  useEffect(() => {
    if (keyword.trim() === '' && searchQuery !== '') {
      setSearchQuery('');
    }
  }, [searchQuery, keyword]);

  return (
    <Screen>
      <SearchBar
        value={keyword}
        onChange={setKeyword}
        onSubmit={() => {
          setSearchQuery(keyword.trim());
          setCategory(null);
        }}
      />

      <CategoryFilter
        selected={category}
        onSelect={(value: string | null) => {
          setCategory(value);
          setSearchQuery('');
        }}
      />

      {}
      <NewsList
        data={data}
        isLoading={isLoading}
        isError={isError}
        refetch={refetch}
        fetchNextPage={fetchNextPage}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isRefetching={isRefetching}
        navigation={navigation}
      />

      {isError && (
        <ErrorBox>
          <ErrorText>Ошибка загрузки новостей: {error.message}</ErrorText>
          <Btn onPress={() => refetch()}>
            <BtnText>Try again</BtnText>
          </Btn>
        </ErrorBox>
      )}
    </Screen>
  );
}
