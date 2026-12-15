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
  const payload = JSON.stringify({ id: 1, title: 'Updated by k6', body: 'Sample replacement', userId: 1 });
  const response = http.put(`${BASE_URL}/posts/1`, payload, { headers });
  check(response, {
    'PUT returns 200': (res) => res.status === 200,
    'PUT returns the requested post': (res) => res.json('id') === 1,
  });
  sleep(1);
}
