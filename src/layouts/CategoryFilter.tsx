import React from 'react';
import {
  CategoriesRow,
  CategoryBtn,
  CategoryText,
} from '../components/CategoryComponents';
import {CategoryFilterProps} from '../types/CategoryFilter';

const categories = [
  {label: 'Все', value: null},
  {label: 'Технологии', value: 'technology'},
  {label: 'Спорт', value: 'sports'},
  {label: 'Политика', value: 'politic'},
];

export default function CategoryFilter({
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <CategoriesRow>
      {categories.map(cat => (
        <CategoryBtn
          key={cat.label}
          active={selected === cat.value}
          onPress={() => onSelect(cat.value)}>
          <CategoryText active={selected === cat.value}>
            {cat.label}
          </CategoryText>
        </CategoryBtn>
      ))}
    </CategoriesRow>
  );
}
