import axios from 'axios';

export const client = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});
