use axum::{http::StatusCode, response::{IntoResponse, Response}, Json};
use serde_json::json;

/// Unified error type. Every handler returns `Result<T, AppError>`.
/// Adding new variants is non-destructive (OCP).
#[derive(Debug, thiserror::Error)]
pub enum AppError {
    #[error("database error: {0}")]
    Database(#[from] aws_sdk_dynamodb::Error),
    #[error("bad request: {0}")]
    BadRequest(String),
}

/// Single conversion point: domain error -> HTTP response (DRY).
impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let (status, message) = match &self {
            AppError::Database(_) => (StatusCode::INTERNAL_SERVER_ERROR, self.to_string()),
            AppError::BadRequest(_) => (StatusCode::BAD_REQUEST, self.to_string()),
        };
        (status, Json(json!({ "error": message }))).into_response()
    }
}
