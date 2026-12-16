// Сценарій завдання 8. Перед запуском: npm.cmd start
const base = process.env.API_URL ?? 'http://localhost:3000/api/v1';
async function call(method, path, { token, body, requestId, expected } = {}) {
  const headers = {};
  if (token) headers.Authorization = 'Bearer ' + token;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (requestId) headers['X-Request-Id'] = requestId;
  const response = await fetch(base + path, {
    method, headers, ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const data = response.status === 204 ? null : await response.json();
  console.log(method + ' ' + path + ' -> ' + response.status,
    '| X-Request-Id:', response.headers.get('x-request-id'),
    '| Server-Timing:', response.headers.get('server-timing') ?? '-');
  if (response.status !== expected) throw new Error('Очікуваний статус ' + expected + ', отримано ' + response.status);
  if (path !== '/auth/login') console.log(JSON.stringify(data));
  return data;
}

const student = await call('POST', '/auth/login', {
  body: { email: 'a.petrenko@college.example.ua', password: 'student123' }, expected: 200,
});
const ticket = await call('POST', '/tickets', {
  token: student.accessToken, body: { title: 'Перевірка конвеєра ПР7', priority: 'low' },
  expected: 201, requestId: 'pr07-demo-0001',
});
const path = '/tickets/' + ticket.id + '/status';
await call('POST', path, { token: student.accessToken, body: { status: 'in_progress' }, expected: 403 });
const teacher = await call('POST', '/auth/login', {
  body: { email: 'm.koval@college.example.ua', password: 'teacher123' }, expected: 200,
});
await call('POST', path, { token: teacher.accessToken, body: { status: 'in_progress' }, expected: 200 });
await call('GET', '/tickets', { expected: 401 });
await call('GET', '/health', { expected: 200, requestId: 'pr07-demo-0001' });
console.log('Сценарій успішно пройдено.');
