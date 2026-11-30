const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const fixture = require('../fixtures/demo.json');

const page = readFileSync(join(__dirname, 'index.html'));
const demoSession = 'local-demo-session';

function json(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}

async function handle(request, response) {
  const route = `${request.method} ${request.url}`;
  if (route === 'GET /') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return response.end(page);
  }

  if (route === 'POST /demo/session') {
    return json(response, 200, { session: demoSession });
  }

  if (request.headers.authorization !== `Bearer ${demoSession}`) {
    return json(response, 401, { error: 'Session required' });
  }

  switch (route) {
    case 'GET /demo/profile':
      return json(response, 200, fixture.patient);
    case 'GET /demo/appointments/demo-completed':
      return json(response, 200, fixture.finishedAppointment);
    case 'PATCH /demo/appointments/demo-completed':
      return json(response, 409, { error: 'Completed appointments cannot be rescheduled' });
    case 'POST /demo/appointments': {
      let body = '';
      for await (const chunk of request) body += chunk;
      const { provider, slot } = JSON.parse(body);
      if (provider !== fixture.provider || slot !== fixture.slot) {
        return json(response, 422, { error: 'A valid provider and time are required' });
      }
      return json(response, 201, { provider, slot, status: 'booked' });
    }
    default:
      return json(response, 404, { error: 'Demo route not found' });
  }
}

http.createServer((request, response) => {
  handle(request, response).catch(() => json(response, 400, { error: 'Invalid request' }));
}).listen(4173, '127.0.0.1');
