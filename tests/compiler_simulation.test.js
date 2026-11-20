import { describe, expect, test } from "bun:test";

function synthesizeGraphQL({ name, endpoint, method, fields, enableKey, enableCache, enableAuth }) {
  let sdl = `extend schema\n  @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key", "@shareable"])\n\n`;
  sdl += `type Query {\n  get${name}(id: ID!): ${name}\n`;
  sdl += `    @rest(endpoint: "${endpoint}", method: ${method})\n`;
  if (enableCache) sdl += `    @cache(maxAge: 300, scope: PUBLIC)\n`;
  if (enableAuth) sdl += `    @auth(roles: ["admin", "service"])\n`;
  sdl += `}\n\n`;

  const keyDirective = enableKey ? ' @key(fields: "id")' : '';
  sdl += `type ${name}${keyDirective} {\n`;
  sdl += `  id: ID!\n`;
  for (const [k, v] of Object.entries(fields)) {
    sdl += `  ${k}: ${v}\n`;
  }
  sdl += `}`;
  return sdl;
}

function synthesizeTypeScript({ name, fields }) {
  let ts = `export interface ${name} {\n  id: string;\n`;
  for (const [k, v] of Object.entries(fields)) {
    ts += `  ${k}: ${v};\n`;
  }
  ts += `}`;
  return ts;
}

describe("Kiwi Schema Synthesizer Suite", () => {
  test("generates valid Apollo Federation 2.0 schema with @key", () => {
    const sdl = synthesizeGraphQL({
      name: "PaymentIntent",
      endpoint: "https://api.stripe.com/v1/payment_intents/pi_123",
      method: "GET",
      fields: { amount: "Int!", currency: "String!", status: "String!" },
      enableKey: true,
      enableCache: true,
      enableAuth: false,
    });

    expect(sdl).toContain('@link(url: "https://specs.apollo.dev/federation/v2.0"');
    expect(sdl).toContain('type PaymentIntent @key(fields: "id")');
    expect(sdl).toContain('@rest(endpoint: "https://api.stripe.com/v1/payment_intents/pi_123", method: GET)');
    expect(sdl).toContain("@cache(maxAge: 300, scope: PUBLIC)");
    expect(sdl).not.toContain("@auth");
    expect(sdl).toContain("amount: Int!");
  });

  test("applies @auth directive when authentication is enabled", () => {
    const sdl = synthesizeGraphQL({
      name: "SecureVault",
      endpoint: "https://vault.internal/api/secret",
      method: "POST",
      fields: { token: "String!" },
      enableKey: false,
      enableCache: false,
      enableAuth: true,
    });

    expect(sdl).not.toContain('@key(fields: "id")');
    expect(sdl).toContain('@auth(roles: ["admin", "service"])');
    expect(sdl).not.toContain("@cache");
  });

  test("generates strict TypeScript interfaces", () => {
    const ts = synthesizeTypeScript({
      name: "ShopifyOrder",
      fields: { total_price: "number", financial_status: "string" },
    });

    expect(ts).toContain("export interface ShopifyOrder");
    expect(ts).toContain("id: string;");
    expect(ts).toContain("total_price: number;");
    expect(ts).toContain("financial_status: string;");
  });
});
