import React from 'react';
import {
  SearchBox,
  SearchInput,
  SearchText,
} from '../components/SearchComponents';
import {SearchBtn} from '../components/ButtonComponents';
import {SearchBarProps} from '../types/SearchBar';

export default function SearchBar({value, onChange, onSubmit}: SearchBarProps) {
  return (
    <SearchBox>
      <SearchInput
        value={value}
        placeholder="Search news..."
        placeholderTextColor={'#999'}
        onChangeText={onChange}
      />
      <SearchBtn onPress={onSubmit}>
        <SearchText>Search</SearchText>
      </SearchBtn>
    </SearchBox>
  );
}
