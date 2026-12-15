import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'https://jsonplaceholder.typicode.com';

export const options = {
  vus: 1,
  iterations: 3,
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<2000'] },
};

export default function () {
  const response = http.get(`${BASE_URL}/posts/1`);
  check(response, {
    'GET returns 200': (res) => res.status === 200,
    'GET returns a post': (res) => res.json('id') === 1,
  });
  sleep(1);
}
