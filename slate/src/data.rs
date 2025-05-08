use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
pub struct Project {
  pub url: String,
  pub last_activity: String,
  pub readme: String,
}

#[derive(Debug, Deserialize)]
pub struct ProjectInfo {
  pub web_url: String,
  pub last_activity_at: String,
}
