import React, {useLayoutEffect} from 'react';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../navigation/RootNavigator';
import {formatDateTime} from '../utils/date';
import {openUrlInBrowser} from '../utils/openUrl';
import {
  Body,
  Container,
  Cover,
  DescriptionText,
  Meta,
  Title,
} from '../components/CardComponents';
import {Btn, BtnText, ButtonRow} from '../components/ButtonComponents';

const FALLBACK_IMAGE = {
  uri: 'https://via.placeholder.com/800x500?text=No+Image',
};

type Props = NativeStackScreenProps<RootStackParamList, 'Article'>;

export default function ArticleScreen({route, navigation}: Props) {
  const {article} = route.params;
  useLayoutEffect(() => {
    navigation.setOptions({
      title: article?.source?.name || 'Статья',
    });
    console.log('ArticleScreen mounted with article:', article);
  }, [navigation, article?.source, article]);

  const imageSource = article?.urlToImage
    ? {uri: article.urlToImage}
    : FALLBACK_IMAGE;

  const articleText =
    article?.content || article?.description || 'Нет содержания';
  return (
    <Container>
      <Cover height={320} source={imageSource} resizeMode="cover" />
      <Body>
        <Title>{article?.title}</Title>
        <Meta>
          {article?.author ? `${article.author} • ` : ''}
          {formatDateTime(article?.publishedAt)}
        </Meta>
        <DescriptionText>{articleText}</DescriptionText>
      </Body>

      <ButtonRow>
        <Btn onPress={() => navigation.goBack()}>
          <BtnText>Назад</BtnText>
        </Btn>

        {article?.url && (
          <Btn onPress={() => openUrlInBrowser(article.url)}>
            <BtnText>Открыть в браузере</BtnText>
          </Btn>
        )}
      </ButtonRow>
    </Container>
  );
}
