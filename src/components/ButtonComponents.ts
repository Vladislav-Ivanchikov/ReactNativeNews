import styled from 'styled-components/native';

export const ButtonRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px;
`;

export const Btn = styled.TouchableOpacity`
  flex: 1;
  margin-top: 8px;
  padding: 10px 12px;
  text-align: center;
  background: ${({theme}) => theme.colors.primary};
  border-radius: ${({theme}) => theme.radius.sm}px;
  align-self: flex-start;
`;

export const SearchBtn = styled(Btn)`
  flex: none;
`;

export const BtnText = styled.Text`
  color: #fff;
  font-weight: 600;
  text-align: center;
`;
