import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ArticleScreen from '../screens/ArticleScreen';
import {Article} from '../types/news';

export type RootStackParamList = {
  Home: undefined;
  Article: {article?: Article};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{title: 'News USA'}}
      />
      <Stack.Screen
        name="Article"
        component={ArticleScreen}
        options={{title: 'Article'}}
      />
    </Stack.Navigator>
  );
}
