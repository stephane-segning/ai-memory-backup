use async_trait::async_trait;
use crate::domain::*;
use crate::error::AppError;

pub type RepoResult<T> = Result<T, AppError>;

/// Abstraction over how memory changes are stored.
/// Production: DynamoDB. Development/CI: In-memory mock.
/// The handler never knows which impl it's using (DIP).
#[async_trait]
pub trait ChangeRepository: Send + Sync {
    async fn list_recent(&self, limit: i32) -> RepoResult<Vec<MemoryChange>>;
    async fn create(&self, req: CreateChangeRequest) -> RepoResult<MemoryChange>;
}
