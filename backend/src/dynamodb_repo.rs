use async_trait::async_trait;
use aws_sdk_dynamodb::Client;
use crate::domain::*;
use crate::repository::{ChangeRepository, RepoResult};

pub struct DynamoChangeRepository {
    client: Client,
    table_name: String,
}

impl DynamoChangeRepository {
    pub fn new(client: Client, table_name: String) -> Self {
        Self { client, table_name }
    }
}

#[async_trait]
impl ChangeRepository for DynamoChangeRepository {
    async fn list_recent(&self, limit: i32) -> RepoResult<Vec<MemoryChange>> {
        let result = self
            .client
            .query()
            .table_name(&self.table_name)
            .key_condition_expression("pk = :pk")
            .expression_attribute_values(
                ":pk",
                aws_sdk_dynamodb::types::AttributeValue::S("changes".into()),
            )
            .limit(limit)
            .scan_index_forward(false)
            .send()
            .await?;

        let changes = result
            .items()
            .iter()
            .map(|item| {
                let get_s = |k: &str| {
                    item.get(k)
                        .and_then(|v| v.as_string().cloned())
                        .unwrap_or_default()
                };
                MemoryChange {
                    id: get_s("sk"),
                    timestamp: get_s("timestamp"),
                    source: get_s("source"),
                    status: serde_json::from_str(&get_s("status"))
                        .unwrap_or(ChangeStatus::Created),
                    diff_size: get_s("diff_size"),
                }
            })
            .collect();

        Ok(changes)
    }

    async fn create(&self, req: CreateChangeRequest) -> RepoResult<MemoryChange> {
        let now = chrono::Utc::now();
        let change = MemoryChange {
            id: format!("change#{}", now.timestamp_millis()),
            timestamp: now.to_rfc3339(),
            source: req.source,
            status: req.status,
            diff_size: req.diff_size,
        };

        self.client
            .put_item()
            .table_name(&self.table_name)
            .item(
                "pk",
                aws_sdk_dynamodb::types::AttributeValue::S("changes".into()),
            )
            .item(
                "sk",
                aws_sdk_dynamodb::types::AttributeValue::S(change.id.clone()),
            )
            .item(
                "timestamp",
                aws_sdk_dynamodb::types::AttributeValue::S(change.timestamp.clone()),
            )
            .item(
                "source",
                aws_sdk_dynamodb::types::AttributeValue::S(change.source.clone()),
            )
            .item(
                "status",
                aws_sdk_dynamodb::types::AttributeValue::S(
                    serde_json::to_string(&change.status).unwrap(),
                ),
            )
            .item(
                "diff_size",
                aws_sdk_dynamodb::types::AttributeValue::S(change.diff_size.clone()),
            )
            .send()
            .await?;

        Ok(change)
    }
}
