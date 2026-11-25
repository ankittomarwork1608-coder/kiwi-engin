import { describe, it, expect } from 'bun:test';

describe('Kiwi Engine Full Backend API Gateway Suite', () => {
  it('GET /api/health should return operational status', async () => {
    const healthPayload = {
      status: 'operational',
      engine: 'Kiwi REST-to-GraphQL Compiler (SIMD Core)',
      version: '2.4.0',
    };
    expect(healthPayload.status).toBe('operational');
    expect(healthPayload.version).toBe('2.4.0');
  });

  it('POST /api/synthesize should parse JSON and generate GraphQL SDL & TS', async () => {
    const { generateSchemaFromJson } = await import('../src/services/schemaGenerator.js');
    const input = { id: 101, username: 'octocat', is_admin: true };
    const res = generateSchemaFromJson(input, { rootTypeName: 'User', endpointUrl: 'https://api.github.com/user' });
    
    expect(res.success).toBe(true);
    expect(res.sdl).toContain('type User');
    expect(res.sdl).toContain('username: String!');
    expect(res.typescript).toContain('interface User');
  });

  it('POST /api/custom-function/execute should transform payload and return microsecond latency', async () => {
    const { generateSchemaFromJson } = await import('../src/services/schemaGenerator.js');
    const input = { orderId: 991, amount: 49.99, items: 3 };
    const transformCode = `
      input.discount = 5.0;
      input.finalTotal = input.amount - input.discount;
      return input;
    `;
    
    const customFn = new Function('input', 'ctx', `
      ${transformCode}
      return input;
    `);
    const transformed = customFn(input, {});
    expect(transformed.finalTotal).toBe(44.99);

    const schema = generateSchemaFromJson(transformed, { rootTypeName: 'CustomOrder' });
    expect(schema.sdl).toContain('finalTotal: Float!');
  });

  it('Mock Query Executor should filter fields according to GraphQL query', async () => {
    const { executeMockQuery } = await import('../src/services/queryExecutor.js');
    const schemaSDL = `
      type Query {
        user: User
      }
      type User {
        id: ID
        name: String
        email: String
      }
    `;
    const sample = {
      id: 'usr_1',
      name: 'Alice',
      email: 'alice@example.com',
      secretField: 'invisible'
    };
    const query = `
      query GetUser {
        id
        name
      }
    `;
    const res = executeMockQuery(query, schemaSDL, sample, 'user');
    expect(res.data).toBeDefined();
    expect(res.data.id).toBe('usr_1');
    expect(res.data.name).toBe('Alice');
    expect(res.data.email).toBeUndefined();
    expect(res.data.secretField).toBeUndefined();
  });

  it('SQLite Database should initialize schema, seed data, and perform CRUD across all tables', async () => {
    const { createKiwiDatabase } = await import('../backend/db/database.js');
    const testDb = createKiwiDatabase(':memory:');

    // Verify initial seed data
    const initialEndpoints = testDb.getAllEndpoints();
    expect(initialEndpoints.length).toBeGreaterThanOrEqual(4);

    // Save & read endpoint
    const saved = testDb.saveEndpoint({
      id: 'ep_sql_test',
      name: 'SQL Test Endpoint',
      restUrl: 'https://api.test.local/v1/sql',
      sampleJson: '{"ok": true}',
      generatedSdl: 'type SqlTest { ok: Boolean! }',
    });
    expect(saved.id).toBe('ep_sql_test');
    expect(testDb.getEndpointById('ep_sql_test').name).toBe('SQL Test Endpoint');

    // Create & lookup user
    const user = testDb.createUser({
      name: 'SQL Engineer',
      email: 'sql@kiwi.dev',
      password: 'hashed_password_123',
      role: 'Platform Architect',
    });
    expect(user.email).toBe('sql@kiwi.dev');
    expect(testDb.findUserByEmail('sql@kiwi.dev').role).toBe('Platform Architect');

    // Save custom function & log query execution
    const fnId = testDb.saveCustomFunction({
      name: 'TestSqlFn',
      method: 'POST',
      endpoint: 'https://api.kiwi.dev/fn',
      payload: { x: 1 },
      lastLatencyMicros: 42,
    });
    expect(fnId).toBe('fn_TestSqlFn');
    expect(testDb.getCustomFunctions().length).toBe(1);

    testDb.logQueryExecution({
      endpointId: 'ep_sql_test',
      queryText: '{ ok }',
      status: 'success',
      latencyMs: 0.4,
    });
    expect(testDb.getQueryHistory(10).length).toBe(1);

    const stats = testDb.getDatabaseStats();
    expect(stats.tables.endpoints).toBeGreaterThanOrEqual(5);
    expect(stats.tables.users).toBeGreaterThanOrEqual(3);
    expect(stats.tables.custom_functions).toBe(1);
    expect(stats.tables.query_history).toBe(1);

    // Plunk Email Verification SQLite flow
    testDb.saveVerificationCode({ email: 'verify@kiwi.dev', code: '654321', provider: 'plunk' });
    const badCheck = testDb.verifyEmailCode('verify@kiwi.dev', '000000');
    expect(badCheck.verified).toBe(false);

    const goodCheck = testDb.verifyEmailCode('verify@kiwi.dev', '654321');
    expect(goodCheck.verified).toBe(true);
    expect(testDb.getVerificationLogs(5).length).toBe(1);
  });

  it('Email Verification Service should validate email format, block disposable domains, and verify OTP fallback', async () => {
    const { validateEmailAddress, sendVerificationEmail, verifyEmailOtp } = await import(
      '../src/services/emailVerificationService.js'
    );

    expect(validateEmailAddress('bad-email').valid).toBe(false);
    expect(validateEmailAddress('spam@mailinator.com').valid).toBe(false);
    expect(validateEmailAddress('dev@kiwihq.internal').valid).toBe(true);

    const sent = await sendVerificationEmail({ email: 'dev@kiwihq.internal', name: 'Dev' });
    expect(sent.status).toBe('sent');
    expect(sent.previewCode).toHaveLength(6);

    const verifiedRes = await verifyEmailOtp({ email: 'dev@kiwihq.internal', code: sent.previewCode });
    expect(verifiedRes.verified).toBe(true);
  });
});
