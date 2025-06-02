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
) -> Result<std::vec::Vec<ProjectListing>, anyhow::Error> {
  let queries = query_project(user_name).await?;
  let mut result = std::vec::Vec::new();

  for query in queries {
    result.push(ProjectListing {
      name: query.name,
      path: query.path_with_namespace,
    })
  }

  Ok(result)
}

async fn query_project(
  user_name: String,
) -> Result<std::vec::Vec<ProjectQuery>, anyhow::Error> {
  info!(
    "Getting projects belonging to user: {}",
    user_name
  );

  let url = format!(
    "https://gitlab.com/api/v4/users/{}/projects",
    user_name
  );

  let response = reqwest::get(&url)
    .await?
    .json::<std::vec::Vec<ProjectQuery>>()
    .await?;

  Ok(response)
}
