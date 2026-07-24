mod domain;
mod repository;
mod dynamodb_repo;
mod handlers;
mod error;

use axum::{routing::{get, post}, Router};
use std::sync::Arc;
use repository::ChangeRepository;

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt()
        .without_time()
        .with_max_level(tracing::Level::INFO)
        .init();

    let config = aws_config::from_env().load().await;
    let dynamodb = aws_sdk_dynamodb::Client::new(&config);
    let table_name = std::env::var("TABLE_NAME").expect("TABLE_NAME must be set");

    let repo: Arc<dyn ChangeRepository> = Arc::new(
        dynamodb_repo::DynamoChangeRepository::new(dynamodb, table_name),
    );

    let app = Router::new()
        .route(
            "/changes",
            get(handlers::list_changes).post(handlers::create_change),
        )
        .with_state(repo);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000")
        .await
        .unwrap();
    axum::serve(listener, app).await.unwrap();
}
