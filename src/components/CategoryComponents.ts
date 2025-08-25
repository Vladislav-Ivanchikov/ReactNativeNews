import styled from 'styled-components/native';

export const CategoriesRow = styled.View`
  width: 100%;
  margin-top: 8px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 0 8px 8px;
  gap: 8px;
`;

export const CategoryBtn = styled.TouchableOpacity<{active?: boolean}>`
  padding: 6px 12px;
  border-radius: 20px;
  background: ${({active, theme}) =>
    active ? theme.colors.primary : theme.colors.card};
`;

export const CategoryText = styled.Text<{active?: boolean}>`
  color: ${({active, theme}) => (active ? '#fff' : theme.colors.text)};
`;
