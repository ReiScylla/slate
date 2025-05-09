mod project;
mod user;

use axum::{Json, Router, extract::Path, routing::get};
use slate::data::{Project, ProjectListing};

async fn get_projects(
  Path(user_name): Path<String>,
) -> Json<std::vec::Vec<ProjectListing>> {
  let projects = user::get_projects(user_name).await;

  Json(projects)
}

async fn project_single(
  Path(project_name): Path<String>,
) -> Json<Project> {
  let project = project::get_project(project_name).await;
  Json(project)
}

// basic handler that responds with a static string
async fn root() -> &'static str {
  "Success!"
}

#[tokio::main]
async fn main() {
  let app = Router::new()
    .route("/", get(root))
    .route("/project/{project_name}", get(project_single))
    .route("/projects/{user_name}", get(get_projects));

  let listener =
    tokio::net::TcpListener::bind("127.0.0.1:3000")
      .await
      .unwrap();
  println!(
    "listening on {}",
    listener.local_addr().unwrap()
  );
  axum::serve(listener, app).await.unwrap();
}
