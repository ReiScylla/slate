use log::info;
use serde::Deserialize;
use slate::data::Project;
use slate::url_string::escape_slashes;

#[derive(Deserialize)]
struct ProjectQuery {
  name: String,
  // readme_url: String,
  web_url: String,
  last_activity_at: String,
}
pub async fn get_project(name: String) -> Result<Project, anyhow::Error> {
  info!("Getting project with id: {}", name);


  let readme_path = "README.md".to_owned();
  let project_query = query_project( name.clone()).await?;
  let readme =
    query_file( name, readme_path).await?;

  Ok(Project {
    name: project_query.name,
    readme: readme,
    url: project_query.web_url,
    last_activity: project_query.last_activity_at,
  })
}

async fn query_project(
  project_name: String,
) -> Result<ProjectQuery, anyhow::Error> {
  info!("Getting project information...");

  let url = format!("https://gitlab.com/api/v4/projects/{}", escape_slashes(project_name));

  let request = reqwest::get(&url).await?.json::<ProjectQuery>().await?;

  Ok(ProjectQuery{
    name: request.name,
    web_url: request.web_url,
    last_activity_at: request.last_activity_at,
  })

}

async fn query_file(
  project_name: String,
  file_path: String,
) -> Result<String, anyhow::Error> {
  info!("Getting project readme...");

  let url = format!("https://gitlab.com/api/v4/projects/{}/repository/files/{}/raw", escape_slashes(project_name), escape_slashes(file_path));

  let response = reqwest::get(url).await?.text().await?;
  Ok(response)

}
