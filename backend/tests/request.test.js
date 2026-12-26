import './setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { Duplex } from 'node:stream';
import { once } from 'node:events';
import app from '../src/app.js';
import { Request } from '../src/models/index.js';
import logger from '../src/utils/logger.js';

const example = { title: 'AC Repair', category: 'Maintenance', budget: 500, city: 'Dubai' };

// Exercise Express and the HTTP parser without binding a port or writing to MySQL.
function post(input) {
    return sendRequest('POST', '', typeof input === 'string' ? input : JSON.stringify(input));
}

async function sendRequest(method, suffix = '', payload = '') {
    let output = '';
    const socket = new Duplex({
        read() {},
        write(chunk, encoding, done) {
            output += chunk.toString();
            done();
        },
    });
    const finished = once(socket, 'finish');
    createServer(app).emit('connection', socket);
    socket.push([
        `${method} /api/v1/requests${suffix} HTTP/1.1`,
        'Host: localhost',
        'Content-Type: application/json',
        'Content-Length: ' + Buffer.byteLength(payload),
        'Connection: close', '', payload,
    ].join('\r\n'));
    await finished;
    const [headers, body] = output.split('\r\n\r\n');
    assert.match(headers, /x-request-id: [a-f0-9-]+/i);
    return { status: Number(headers.split(' ')[1]), body: JSON.parse(body) };
}

test('returns the selected request with its quotes and matching count', async t => {
    const quotes = [
        { id: 11, providerName: 'A', amount: '450.00', message: null, createdAt: '2026-12-20T10:00:00.000Z' },
        { id: 12, providerName: 'B', amount: '480.00', message: 'Includes parts', createdAt: '2026-12-21T10:00:00.000Z' },
    ];
    const find = t.mock.method(Request, 'findByPk', async id => ({
        ...example, id, quotes: quotes.map(quote => ({ ...quote, requestId: id })),
    }));
    const { status, body } = await sendRequest('GET', '/5');
    assert.equal(status, 200);
    assert.equal(body.data.id, 5);
    assert.equal(body.data.quoteCount, 2);
    assert.deepEqual(body.data.quotes, quotes);
    assert.equal(find.mock.calls[0].arguments[1].include[0].association, 'quotes');
});

test('distinguishes a request without quotes from a missing request', async t => {
    t.mock.method(Request, 'findByPk', async id => id === 7 ? { ...example, id, quotes: [] } : null);
    const { status, body } = await sendRequest('GET', '/7');
    assert.equal(status, 200);
    assert.equal(body.data.quoteCount, 0);
    assert.deepEqual(body.data.quotes, []);
    const missing = await sendRequest('GET', '/8');
    assert.equal(missing.status, 404);
    assert.equal(missing.body.message, 'Request not found');
});

test('rejects invalid request IDs before querying', async t => {
    const find = t.mock.method(Request, 'findByPk', async () => null);
    for (const id of ['0', '-1', '1.5', 'abc', '1e2', '4294967296']) {
        assert.equal((await sendRequest('GET', '/' + id)).status, 400);
    }
    assert.equal(find.mock.callCount(), 0);
});

test('lists all requests with numeric counts including zero', async t => {
    const find = t.mock.method(Request, 'findAll', async () => [
        { ...example, id: 1, quoteCount: '2' },
        { ...example, id: 2, quoteCount: '0' },
    ]);
    const { status, body } = await sendRequest('GET');
    assert.equal(status, 200);
    assert.deepEqual(find.mock.calls[0].arguments[0].where, {});
    assert.deepEqual(find.mock.calls[0].arguments[0].order, [['createdAt', 'DESC'], ['id', 'DESC']]);
    assert.deepEqual(body.data.map(row => row.quoteCount), [2, 0]);
});

test('filters by one category and returns an empty list for no matches', async t => {
    const find = t.mock.method(Request, 'findAll', async () => []);
    const { status, body } = await sendRequest('GET', '?category=IT%20Services');
    assert.equal(status, 200);
    assert.deepEqual(find.mock.calls[0].arguments[0].where, { category: 'IT Services' });
    assert.deepEqual(find.mock.calls[0].arguments[0].order, [['createdAt', 'DESC'], ['id', 'DESC']]);
    assert.deepEqual(body.data, []);
});

test('rejects blank, repeated and oversized categories before querying', async t => {
    const find = t.mock.method(Request, 'findAll', async () => []);
    for (const query of ['?category=%20', '?category=A&category=B', '?category=' + 'a'.repeat(101)]) {
        assert.equal((await sendRequest('GET', query)).status, 400);
    }
    assert.equal(find.mock.callCount(), 0);
});

test('creates an AED request and excludes extra fields from persistence and logs', async t => {
    const debug = t.mock.method(logger, 'debug', () => {});
    t.mock.method(Request, 'create', async fields => {
        assert.deepEqual(fields, { ...example, budget: '500.00' });
        const record = Request.build({ ...fields, id: 42 });
        await record.validate();
        return record;
    });
    const { status, body } = await post({ ...example, title: ' AC Repair ', currency: 'USD', password: 'hidden-value' });
    assert.equal(status, 201);
    assert.equal(body.data.currency, 'AED');
    assert.equal(body.data.id, 42);
    assert.equal(body.data.budget, '500.00');
    const logs = JSON.stringify(debug.mock.calls.map(call => call.arguments));
    assert.match(logs, /AC Repair/);
    assert.doesNotMatch(logs, /hidden-value/);
});

test('accepts the smallest and largest AED amounts without rounding', async t => {
    t.mock.method(Request, 'create', async fields => {
        const record = Request.build(fields);
        await record.validate();
        return record;
    });
    for (const budget of ['0.01', '9999999999.99']) {
        const { status, body } = await post({ ...example, budget });
        assert.equal(status, 201);
        assert.equal(body.data.budget, budget);
    }
});

test('identifies every missing field and enforces text limits', async t => {
    const create = t.mock.method(Request, 'create', () => {});
    const missing = await post({});
    assert.equal(missing.status, 400);
    assert.deepEqual(missing.body.errors.map(item => item.field).sort(), ['budget', 'category', 'city', 'title']);
    for (const [field, length] of Object.entries({ title: 150, category: 100, city: 100 })) {
        const { status, body } = await post({ ...example, [field]: 'x'.repeat(length + 1) });
        assert.equal(status, 400);
        assert.equal(body.errors[0].field, field);
    }
    assert.equal(create.mock.callCount(), 0);
});

test('rejects bad fields and malformed JSON before persistence', async t => {
    const create = t.mock.method(Request, 'create', () => {});
    for (const budget of [0, -1, '1.234', null, '10000000000', true]) {
        const { status, body } = await post({ ...example, budget, city: ' ' });
        assert.equal(status, 400);
        assert.deepEqual(body.errors.map(error => error.field), ['city', 'budget']);
    }
    assert.equal((await post('{')).status, 400);
    assert.equal(create.mock.callCount(), 0);
});

test('logs database error codes without exposing database details', async t => {
    const log = t.mock.method(logger, 'error', () => {});
    t.mock.method(Request, 'create', async () => {
        throw Object.assign(new Error('private SQL'), { original: { code: 'ER_TEST' } });
    });
    const { status, body } = await post(example);
    assert.equal(status, 500);
    assert.equal(body.success, false);
    assert.equal(log.mock.calls[0].arguments[1].code, 'ER_TEST');
    assert.doesNotMatch(JSON.stringify([body, log.mock.calls[0].arguments]), /private SQL/);
});
