import {SafeAreaView} from 'react-native';
import styled from 'styled-components/native';

export const Screen = styled(SafeAreaView)`
  flex: 1;
  background: ${({theme}) => theme.colors.bg};
  align-items: center;
  justify-content: center;
`;
