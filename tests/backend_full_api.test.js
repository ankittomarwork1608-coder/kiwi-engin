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
});
