use gitlab::GitlabBuilder;
use gitlab::api::{AsyncQuery, users};
use log::info;
use serde::Deserialize;
use slate::data::ProjectListing;

#[derive(Deserialize)]
struct ProjectQuery {
  name: String,
  path_with_namespace: String,
}

pub async fn get_projects(
  user_name: String,
) -> std::vec::Vec<ProjectListing> {
  let queries = query_project(user_name).await;

  let mut result = std::vec::Vec::new();

  for query in queries {
    result.push(ProjectListing {
      name: query.name,
      path: query.path_with_namespace,
    })
  }

  result
}

async fn query_project(
  user_name: String,
) -> std::vec::Vec<ProjectQuery> {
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
