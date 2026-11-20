mod compiler;
mod handlers;

use axum::{
    routing::{get, post},
    Router,
};
use std::net::SocketAddr;
use tower_http::cors::{Any, CorsLayer};
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

#[tokio::main]
async fn main() {
    // 1. Initialize high-speed structured telemetry
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "kiwi_engine_server=debug,tower_http=debug".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    // 2. Configure CORS to allow frontend connections
    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    // 3. Assemble routes
    let app = Router::new()
        .route("/api/health", get(handlers::health_handler))
        .route("/api/synthesize", post(handlers::synthesize_handler))
        .route("/api/benchmark", post(handlers::benchmark_handler))
        .layer(cors);

    // 4. Bind address
    let port = std::env::var("PORT").unwrap_or_else(|_| "8080".to_string());
    let addr: SocketAddr = format!("0.0.0.0:{}", port)
        .parse()
        .expect("Invalid address format");

    println!("╔════════════════════════════════════════════════════════════╗");
    println!("║       ⚡ KIWI ENGINE RUST CORE — API GATEWAY v2.4 GA       ║");
    println!("╠════════════════════════════════════════════════════════════╣");
    println!("║  Status: OPERATIONAL                                       ║");
    println!("║  Listening on: http://127.0.0.1:{}                        ║", port);
    println!("║  Endpoints:                                                ║");
    println!("║    - POST /api/synthesize  (REST -> GraphQL & TS AST)      ║");
    println!("║    - POST /api/benchmark   (High-Throughput SIMD stats)    ║");
    println!("║    - GET  /api/health      (Engine Telemetry)              ║");
    println!("╚════════════════════════════════════════════════════════════╝");

    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
