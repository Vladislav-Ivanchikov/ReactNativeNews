import styled from 'styled-components/native';

export const ErrorBox = styled.View`
  margin: 16px;
  padding: 12px;
  border-radius: ${({theme}) => theme.radius.sm}px;
  background: ${({theme}) => theme.colors.card};
  border: 1px solid ${({theme}) => theme.colors.danger};
`;
export const ErrorText = styled.Text`
  color: ${({theme}) => theme.colors.danger};
`;
