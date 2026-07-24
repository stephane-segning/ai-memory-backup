use serde::{Deserialize, Serialize};

/// A single recorded change in AI memory backup.
/// Pure data — no dependency on axum, AWS SDK, or storage layer.
#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct MemoryChange {
    pub id: String,
    pub timestamp: String,
    pub source: String,
    pub status: ChangeStatus,
    pub diff_size: String,
}

#[derive(Serialize, Deserialize, Debug, Clone, PartialEq)]
#[serde(rename_all = "lowercase")]
pub enum ChangeStatus {
    Created,
    Modified,
    Deleted,
}

/// Incoming request payload — only fields the client provides.
/// Server fills `id`, `timestamp`.
#[derive(Deserialize)]
pub struct CreateChangeRequest {
    pub source: String,
    pub status: ChangeStatus,
    pub diff_size: String,
}
