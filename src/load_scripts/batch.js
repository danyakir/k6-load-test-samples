import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'https://jsonplaceholder.typicode.com';

export const options = {
  vus: 1,
  iterations: 3,
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<2000'] },
};

export default function () {
  const responses = http.batch([
    ['GET', `${BASE_URL}/posts/1`],
    ['GET', `${BASE_URL}/posts/2`],
  ]);
  check(responses[0], { 'batch GET /posts/1 returns 200': (res) => res.status === 200 });
  check(responses[1], { 'batch GET /posts/2 returns 200': (res) => res.status === 200 });
  sleep(1);
}
