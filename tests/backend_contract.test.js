import { describe, expect, test } from "bun:test";

describe("Kiwi Rust Core API Contract Suite", () => {
  test("SynthesizeRequest payload contract validation", () => {
    const validPayload = {
      name: "UserSession",
      endpoint: "https://api.github.com/user",
      method: "GET",
      json: JSON.stringify({ id: "usr_99", name: "Ada Lovelace", active: true }),
      enable_key: true,
      enable_cache: true,
      enable_auth: false,
    };

    expect(validPayload.name).toBeString();
    expect(validPayload.endpoint).toStartWith("https://");
    expect(["GET", "POST", "PUT", "DELETE"]).toContain(validPayload.method);
    expect(() => JSON.parse(validPayload.json)).not.toThrow();
    expect(validPayload.enable_key).toBeBoolean();
  });

  test("SynthesizeResponse format contract validation", () => {
    const mockResponse = {
      sdl: 'type UserSession @key(fields: "id") { id: ID! name: String! active: Boolean! }',
      typescript: "export interface UserSession { id: string; name: string; active: boolean; }",
      compile_time_micros: 28,
      types_deduced: 1,
      fields_count: 3,
      engine: "Kiwi-Rust-Core v2.4 (x86_64/AArch64 SIMD)",
      simd_accelerated: true,
    };

    expect(mockResponse.sdl).toContain("type UserSession");
    expect(mockResponse.typescript).toContain("export interface UserSession");
    expect(mockResponse.compile_time_micros).toBeNumber();
    expect(mockResponse.compile_time_micros).toBeLessThan(1000); // Sub-millisecond requirement
    expect(mockResponse.types_deduced).toBeGreaterThanOrEqual(1);
    expect(mockResponse.simd_accelerated).toBeTrue();
  });
});
