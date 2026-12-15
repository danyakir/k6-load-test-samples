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
  const response = http.patch(
    `${BASE_URL}/posts/1`,
    JSON.stringify({ title: 'Patched by k6' }),
    { headers },
  );
  check(response, {
    'PATCH returns 200': (res) => res.status === 200,
    'PATCH returns the changed title': (res) => res.json('title') === 'Patched by k6',
  });
  sleep(1);
}
