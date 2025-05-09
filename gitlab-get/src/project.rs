use gitlab::api::{AsyncQuery, projects};
use gitlab::{AsyncGitlab, GitlabBuilder};
use log::info;
use serde::Deserialize;
use slate::data::Project;

#[derive(Deserialize)]
struct ProjectQuery {
  name: String,
  // readme_url: String,
  web_url: String,
  last_activity_at: String,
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
  let project_query = query_project(&client, &name).await;
  let readme =
    query_file(&client, &name, readme_path).await;

  Project {
    name: project_query.name,
    readme: readme,
    url: project_query.web_url,
    last_activity: project_query.last_activity_at,
  }
}

async fn query_project(
  client: &AsyncGitlab,
  project_name: &String,
) -> ProjectQuery {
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
