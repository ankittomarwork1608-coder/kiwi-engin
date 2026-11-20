import { describe, expect, test } from "bun:test";

const PRESETS = {
  stripe: {
    endpoint: "https://api.stripe.com/v1/payment_intents/pi_3MtwBw",
    method: "GET",
    payload: {
      id: "pi_3MtwBwLkdIwHu7ix",
      amount: 10999,
      currency: "usd",
      status: "succeeded",
      created: 1698242000,
      customer: {
        id: "cus_NjhKqW2L3489aK",
        email: "sarah@cyberdyne.org",
        delinquent: false,
      },
      payment_method: {
        type: "card",
        card: {
          brand: "visa",
          last4: "4242",
        },
      },
    },
  },
  shopify: {
    endpoint: "https://myshop.myshopify.com/admin/api/2026-10/orders/820982.json",
    method: "GET",
    payload: {
      id: 820982,
      total_price: "149.95",
      financial_status: "paid",
      customer: {
        id: 99281,
        email: "elena@berlin-tech.de",
        verified: true,
      },
      line_items: [
        {
          id: 512,
          title: "Mechanical Keyboard",
          quantity: 1,
          price: "129.99",
        },
      ],
    },
  },
  github: {
    endpoint: "https://api.github.com/repos/kiwihq/engine/pulls/842",
    method: "GET",
    payload: {
      id: 13491024,
      number: 842,
      state: "open",
      title: "feat(engine): Rust AST zero-copy",
      user: {
        login: "octocat-senior",
        site_admin: false,
      },
      additions: 482,
      deletions: 61,
    },
  },
  openai: {
    endpoint: "https://api.openai.com/v1/chat/completions",
    method: "POST",
    payload: {
      id: "chatcmpl-9K8d92Ls",
      object: "chat.completion",
      created: 1715000000,
      model: "gpt-4o",
      choices: [{ index: 0, message: { role: "assistant", content: "Synthesized!" }, finish_reason: "stop" }],
    },
  },
  spotify: {
    endpoint: "https://api.spotify.com/v1/tracks/2TpxZ7JUBn3uw46aR7qd6V",
    method: "GET",
    payload: {
      id: "2TpxZ7JUBn3uw46aR7qd6V",
      name: "Midnight Cyberwave",
      duration_ms: 218000,
      popularity: 92,
    },
  },
  pokeapi: {
    endpoint: "https://pokeapi.co/api/v2/pokemon/charizard",
    method: "GET",
    payload: {
      id: 6,
      name: "charizard",
      base_experience: 267,
      types: [{ slot: 1, type: { name: "fire" } }],
    },
  },
};

describe("Kiwi Engine Presets Suite", () => {
  test("OpenAI preset payload has valid model and choices array", () => {
    const { payload, endpoint, method } = PRESETS.openai;
    expect(endpoint).toContain("openai.com");
    expect(method).toBe("POST");
    expect(payload.id).toStartWith("chatcmpl-");
    expect(payload.model).toBe("gpt-4o");
    expect(payload.choices).toBeArray();
  });

  test("Spotify preset payload has valid track name and popularity", () => {
    const { payload, endpoint, method } = PRESETS.spotify;
    expect(endpoint).toContain("spotify.com");
    expect(method).toBe("GET");
    expect(payload.name).toBe("Midnight Cyberwave");
    expect(payload.popularity).toBe(92);
  });

  test("PokeAPI preset payload has valid pokemon name and types", () => {
    const { payload, endpoint, method } = PRESETS.pokeapi;
    expect(endpoint).toContain("pokeapi.co");
    expect(method).toBe("GET");
    expect(payload.name).toBe("charizard");
    expect(payload.types[0].type.name).toBe("fire");
  });
  test("Stripe preset payload has valid ID and payment_method structure", () => {
    const { payload, endpoint, method } = PRESETS.stripe;
    expect(endpoint).toStartWith("https://api.stripe.com");
    expect(method).toBe("GET");
    expect(payload.id).toStartWith("pi_");
    expect(payload.amount).toBeNumber();
    expect(payload.currency).toBe("usd");
    expect(payload.customer.email).toContain("@");
    expect(payload.payment_method.card.last4).toBe("4242");
  });

  test("Shopify preset payload has valid order and line_items array", () => {
    const { payload, endpoint, method } = PRESETS.shopify;
    expect(endpoint).toContain("myshopify.com");
    expect(method).toBe("GET");
    expect(payload.id).toBeNumber();
    expect(payload.line_items).toBeArray();
    expect(payload.line_items.length).toBeGreaterThan(0);
    expect(payload.line_items[0].title).toBe("Mechanical Keyboard");
  });

  test("GitHub preset payload has valid pull request numbers and author", () => {
    const { payload, endpoint, method } = PRESETS.github;
    expect(endpoint).toContain("api.github.com");
    expect(method).toBe("GET");
    expect(payload.number).toBe(842);
    expect(payload.state).toBe("open");
    expect(payload.user.login).toBe("octocat-senior");
    expect(payload.additions).toBeGreaterThan(payload.deletions);
  });
});
