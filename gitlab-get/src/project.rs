use gitlab::api::{AsyncQuery, projects};
use gitlab::{AsyncGitlab, GitlabBuilder};
use log::info;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
pub struct Project {
  pub url: String,
  pub last_activity: String,
  pub readme: String,
}
pub async fn get_project(name: String) -> Project {
  info!("Getting project with id: {}", name);

  let client =
    GitlabBuilder::new_unauthenticated("gitlab.com")
      .build_async()
      .await
      .unwrap();

  info!("Client acquired...");

  let readme_path = "README.md".to_owned();
  let project_info =
    query_project_info(&client, &name).await;
  let readme =
    query_file(&client, &name, readme_path).await;

  println!("test.............");
  println!("{}", readme);

  Project {
    readme: readme,
    url: project_info.web_url,
    last_activity: project_info.last_activity_at,
  }
}

#[derive(Debug, Deserialize)]
struct ProjectInfo {
  web_url: String,
  last_activity_at: String,
}

async fn query_project_info(
  client: &AsyncGitlab,
  project_name: &String,
) -> ProjectInfo {
  info!("Getting project information...");
  let endpoint = projects::Project::builder()
    .project(project_name)
    .build()
    .unwrap();

  info!("Found project info.");

  endpoint.query_async(client).await.unwrap()
}

async fn query_file(
  client: &AsyncGitlab,
  project_name: &String,
  file_path: String,
) -> String {
  info!("Getting project readme...");

  let endpoint =
    projects::repository::files::FileRaw::builder()
      .project(project_name)
      .file_path(file_path)
      .ref_("HEAD")
      .build()
      .unwrap();

  info!("Found readme.");

  let raw_data = gitlab::api::raw(endpoint)
    .query_async(client)
    .await
    .unwrap();
  String::from_utf8(raw_data).unwrap()
  // let temp = endpoint.query_async(client).await.unwrap();
}
