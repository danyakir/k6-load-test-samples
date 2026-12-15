import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'https://jsonplaceholder.typicode.com';
const headers = { 'Content-Type': 'application/json' };

export const options = {
  vus: 1,
  iterations: 3,
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<2000'] },
};

export default function () {
  const payload = JSON.stringify({ title: 'k6 sample', body: 'Created by a load test', userId: 1 });
  const response = http.post(`${BASE_URL}/posts`, payload, { headers });
  check(response, {
    'POST returns 201': (res) => res.status === 201,
    'POST returns a created id': (res) => Boolean(res.json('id')),
  });
  sleep(1);
}
