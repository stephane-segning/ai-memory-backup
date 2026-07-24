use axum::{extract::State, http::StatusCode, Json};
use std::sync::Arc;
use crate::domain::*;
use crate::error::AppError;
use crate::repository::ChangeRepository;

/// GET /changes — list recent memory changes.
/// Thin handler: extract, delegate, respond (SRP).
pub async fn list_changes(
    State(repo): State<Arc<dyn ChangeRepository>>,
) -> Result<Json<Vec<MemoryChange>>, AppError> {
    let changes = repo.list_recent(50).await?;
    Ok(Json(changes))
}

/// POST /changes — record a new memory change.
/// Thin handler: extract, delegate, respond (SRP).
pub async fn create_change(
    State(repo): State<Arc<dyn ChangeRepository>>,
    Json(payload): Json<CreateChangeRequest>,
) -> Result<(StatusCode, Json<MemoryChange>), AppError> {
    let change = repo.create(payload).await?;
    Ok((StatusCode::CREATED, Json(change)))
}
