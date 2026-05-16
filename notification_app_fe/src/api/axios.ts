import axios from 'axios'

const token = ''

export const api = axios.create({
  baseURL: 'http://20.244.56.144/evaluation-service',
  headers: {
    Authorization: `Bearer ${token}`,
  },
})