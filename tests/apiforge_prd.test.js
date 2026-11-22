import { describe, it, expect, beforeEach } from 'bun:test';
import {
  generateGraphQLSDL,
  parseJsonSafe,
  parseRestJson,
  generateGraphQLSchema,
} from '../src/services/schemaGenerator.js';
import { executeMockQuery, parseQueryFields } from '../src/services/queryExecutor.js';
import {
  getStoredEndpoints,
  saveEndpoint,
  updateEndpoint,
  deleteEndpoint,
  resetToSampleData,
  getActiveRole,
  setActiveRole,
  saveEndpointSchema,
} from '../src/services/storageService.js';

describe('APIForge PRD: FR-01 JSON Parsing & Validation', () => {
  it('should parse valid JSON successfully', () => {
    const jsonStr = '{"id": "usr_100", "name": "Alice", "score": 98.5}';
    const result = parseJsonSafe(jsonStr);
    expect(result.valid).toBe(true);
    expect(result.data.name).toBe('Alice');
    expect(result.error).toBe(null);
  });

  it('should catch invalid JSON syntax and return PRD required error message', () => {
    const brokenJson = '{ "name": "Broken", missingQuotes: 123, }';
    const result = parseJsonSafe(brokenJson);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('Invalid JSON format. Check syntax for missing quotes or commas.');
  });
});

describe('APIForge PRD: FR-02 Primitive & Complex Type Deduction', () => {
  it('should correctly infer Int, Float, String, Boolean, ID and custom Types', () => {
    const raw = {
      id: "usr_99",
      username: "antigravity",
      age: 28,
      rating: 4.95,
      is_active: true,
      address: {
        city: "San Francisco",
        zip: 94105
      }
    };

    const { sdl, types } = generateGraphQLSDL(raw, 'User');
    
    expect(sdl).toContain('type User');
    expect(sdl).toContain('id: ID');
    expect(sdl).toContain('username: String');
    expect(sdl).toContain('age: Int');
    expect(sdl).toContain('rating: Float');
    expect(sdl).toContain('is_active: Boolean');
    expect(sdl).toContain('address: UserAddress');
    expect(sdl).toContain('type UserAddress {');
    expect(sdl).toContain('city: String');
    expect(sdl).toContain('zip: Int');
  });

  it('should handle empty arrays with fallback and review comment', () => {
    const raw = {
      tags: []
    };
    const { sdl } = generateGraphQLSDL(raw, 'Post');
    expect(sdl).toContain('tags: [String]');
    expect(sdl).toContain('# Review type: empty array assumed [String]');
  });

  it('should handle null values with fallback and review comment', () => {
    const raw = {
      deleted_at: null
    };
    const { sdl } = generateGraphQLSDL(raw, 'Account');
    expect(sdl).toContain('deleted_at: String');
    expect(sdl).toContain('# Review type: null field assumed String');
  });

  it('should safeguard against deep recursion exceeding depth 5', () => {
    // 6-level deep object
    const deepObj = {
      l1: {
        l2: {
          l3: {
            l4: {
              l5: {
                l6: "too deep"
              }
            }
          }
        }
      }
    };
    const { sdl, warnings } = generateGraphQLSDL(deepObj, 'DeepRoot');
    expect(sdl).toContain('type DeepRoot');
    expect(warnings.length).toBeGreaterThan(0);
  });
});

describe('APIForge PRD: FR-03 & BR-03 Mock Query Execution & Field Validation', () => {
  const schemaSDL = `
    type Query {
      user: User
    }
    type User {
      id: ID
      name: String
      email: String
      profile: Profile
    }
    type Profile {
      bio: String
      website: String
    }
  `;

  const mockData = {
    id: "usr_42",
    name: "Ada Lovelace",
    email: "ada@computing.org",
    profile: {
      bio: "First computer programmer",
      website: "https://lovelace.org"
    },
    internal_token: "secret_never_expose"
  };

  it('should execute mock query and filter payload to only requested fields', () => {
    const query = `
      query GetUser {
        id
        name
        profile {
          bio
        }
      }
    `;

    const res = executeMockQuery(query, schemaSDL, mockData, 'user');
    expect(res.data).toBeDefined();
    expect(res.data.id).toBe("usr_42");
    expect(res.data.name).toBe("Ada Lovelace");
    expect(res.data.profile.bio).toBe("First computer programmer");
    expect(res.data.email).toBeUndefined();
    expect(res.data.internal_token).toBeUndefined();
    expect(res.data.profile.website).toBeUndefined();
    expect(res.latencyMs).toBeGreaterThanOrEqual(0);
  });

  it('should reject invalid query fields with PRD required error message', () => {
    const invalidQuery = `
      query {
        id
        nonExistentField
      }
    `;

    const res = executeMockQuery(invalidQuery, schemaSDL, mockData, 'user');
    expect(res.data).toBe(null);
    expect(res.errors).toBeDefined();
    expect(res.errors.length).toBeGreaterThan(0);
    expect(res.errors[0].message).toContain("Cannot query field 'nonExistentField' on type 'User'");
  });
});

describe('APIForge PRD: FR-05 Storage Service & Vault Persistence', () => {
  beforeEach(() => {
    // Clear localStorage simulation in memory
    resetToSampleData();
  });

  it('should seed default endpoints from sample data', () => {
    const endpoints = getStoredEndpoints();
    expect(endpoints.length).toBeGreaterThanOrEqual(3);
    const userEndpoint = endpoints.find(e => e.id === 'ep_101');
    expect(userEndpoint).toBeDefined();
    expect(userEndpoint.name).toBe('User Profile Endpoint');
  });

  it('should save a new endpoint, retrieve it, update it, and delete it', () => {
    const newEp = {
      name: 'Test Endpoint',
      url: 'https://api.test.com/data',
      jsonPayload: '{"ping": "pong"}',
      schemaSDL: 'type Test { ping: String }'
    };

    const saved = saveEndpoint(newEp);
    expect(saved.id).toBeDefined();

    let list = getStoredEndpoints();
    expect(list.some(e => e.id === saved.id)).toBe(true);

    // Update
    updateEndpoint(saved.id, { name: 'Renamed Test Endpoint' });
    list = getStoredEndpoints();
    const updated = list.find(e => e.id === saved.id);
    expect(updated.name).toBe('Renamed Test Endpoint');

    // Delete
    deleteEndpoint(saved.id);
    list = getStoredEndpoints();
    expect(list.some(e => e.id === saved.id)).toBe(false);
  });

  it('should handle demo role switching between Frontend Developer and API Team Member', () => {
    setActiveRole('API Team Member');
    expect(getActiveRole()).toBe('API Team Member');
    setActiveRole('Frontend Developer');
    expect(getActiveRole()).toBe('Frontend Developer');
  });
});

describe('APIForge PRD: Section 9 API/Service Contract Specification', () => {
  it('parseRestJson should return abstract type tree or throw ERR_INVALID_JSON', () => {
    const tree = parseRestJson('{"status": "active", "code": 200}');
    expect(tree.status).toBe('active');
    expect(tree.code).toBe(200);

    expect(() => parseRestJson('{ broken: json }')).toThrow();
  });

  it('generateGraphQLSchema should return GraphQL SDL string', () => {
    const sdl = generateGraphQLSchema({ id: 101, username: 'alex' }, { rootTypeName: 'UserProfile' });
    expect(sdl).toContain('type UserProfile');
    expect(sdl).toContain('username: String');
  });

  it('executeMockQuery should execute query by endpointId directly', () => {
    resetToSampleData();
    const query = `
      query {
        id
        username
      }
    `;
    const res = executeMockQuery(query, 'ep_101');
    expect(res.data).toBeDefined();
    expect(res.data.id).toBe(101);
    expect(res.data.username).toBe('dev_alex');
  });

  it('saveEndpointSchema should persist endpoint record', () => {
    const saved = saveEndpointSchema({
      name: 'Contract Test API',
      url: 'https://api.contract.test',
      sampleJson: '{"version": 1}',
      schemaSDL: 'type Version { version: Int }',
    });
    expect(saved.id).toBeDefined();
    expect(saved.name).toBe('Contract Test API');
  });
});
