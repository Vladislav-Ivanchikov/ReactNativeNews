import {ScrollView} from 'react-native';
import styled from 'styled-components/native';

export const Container = styled(ScrollView)`
  flex: 1;
  background: ${({theme}) => theme.colors.bg};
`;

export const Card = styled.TouchableOpacity`
  background: ${({theme}) => theme.colors.card};
  border: 1px solid ${({theme}) => theme.colors.border};
  border-radius: ${({theme}) => theme.radius.md}px;
  overflow: hidden;
  margin: 8px 16px;
`;

export const Cover = styled.ImageBackground<{height?: number}>`
  height: ${({height}) => height ?? 180}px;
  background: #222;
`;

export const Body = styled.View`
  padding: 12px;
  gap: 6px;
`;

export const Title = styled.Text`
  color: ${({theme}) => theme.colors.text};
  font-weight: 700;
  font-size: 18px;
`;

export const DescriptionText = styled(Title)`
  font-size: 14px;
`;

export const Meta = styled.Text`
  color: ${({theme}) => theme.colors.textMuted};
  font-size: 12px;
`;
