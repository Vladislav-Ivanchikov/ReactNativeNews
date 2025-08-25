import styled from 'styled-components/native';
import {BtnText} from './ButtonComponents';

export const SearchBox = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 8px;
  background-color: ${({theme}) => theme.colors.bgLight};
  color: ${({theme}) => theme.colors.text};
  border-color: ${({theme}) => theme.colors.border};
  border-width: 1px;
`;

export const SearchInput = styled.TextInput`
  flex: 1;
  padding: 12px 16px;
  border-radius: ${({theme}) => theme.radius.sm}px;
  background: ${({theme}) => theme.colors.bgLight};
  color: ${({theme}) => theme.colors.text};
  border: 1px solid ${({theme}) => theme.colors.border};
`;

export const SearchText = styled(BtnText)`
  color: ${({theme}) => theme.colors.text};
  text-align: center;
`;
