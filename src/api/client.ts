import axios from 'axios';
import {NEWS_API_KEY} from '@env';

export const api = axios.create({
  baseURL: 'https://newsapi.org/v2',
  headers: {
    Authorization: `Bearer ${NEWS_API_KEY}`,
  },
});
