import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5s', target: 10 },
    { duration: '20s', target: 30 },
    { duration: '5s', target: 0 }
  ],
  thresholds: {
    'http_req_duration{group:login}': ['p(95) < 500']
  }
};

const url = 'http://localhost:3000/auth/login';

const payload = JSON.stringify({
  username: 'alice',
  password: 'password1'
});

const params = {
  headers: {
    'Content-Type': 'application/json'
  },
  tags: {
    group: 'login'
  }
};

export default function () {
  const res = http.post(url, payload, params);

  check(res, {
    'status is 200': (r) => r.status === 200,
    'received token': (r) => r.json('token') !== undefined
  });

  sleep(1);
}
