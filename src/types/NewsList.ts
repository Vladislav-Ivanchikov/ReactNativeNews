import {InfiniteData} from '@tanstack/react-query';
import {NewsResponse} from './news';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';

export type NewsListProps = {
  data: InfiniteData<NewsResponse> | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  fetchNextPage: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isRefetching: boolean;
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};
