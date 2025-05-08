use gitlab::GitlabBuilder;
use gitlab::api::{AsyncQuery, users};
use log::info;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Project {
  pub path_with_namespace: String,
}
// #[derive(Debug, Serialize, Deserialize)]
// pub struct Projects {
//   pub data: std::vec::Vec<Project>,
// }

pub async fn get_projects(
  user_name: String,
) -> std::vec::Vec<Project> {
  query_project(user_name).await
}

pub async fn query_project(
  user_name: String,
) -> std::vec::Vec<Project> {
  info!(
    "Getting projects belonging to user: {}",
    user_name
  );

  let client =
    GitlabBuilder::new_unauthenticated("gitlab.com")
      .build_async()
      .await
      .unwrap();

  let endpoint = users::UserProjects::builder()
    .user(user_name)
    .owned(true)
    .build()
    .unwrap();

  endpoint.query_async(&client).await.unwrap()
}
