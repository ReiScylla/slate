use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Clone, Default)]
pub struct Project {
  pub name: String,
  pub url: String,
  pub last_activity: String,
  pub readme: String,
}

#[derive(Serialize, Deserialize)]
pub struct ProjectListing {
  pub name: String,
  pub path: String,
}
