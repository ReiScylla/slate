mod project;
mod user;

#[macro_use]
extern crate rocket;

#[get("/")]
async fn index() -> String {
  String::from("Success!")
}

#[get("/projects/<user_name>")]
async fn get_projects(user_name: String) -> String {
  let projects = user::get_projects(user_name).await;

  serde_json::to_string(&projects).unwrap()
}

#[get("/project/<project_name>")]
async fn project_single(project_name: String) -> String {
  let project = project::get_project(project_name).await;

  serde_json::to_string(&project).unwrap()
}

#[launch]
fn rocket() -> _ {
  rocket::build().mount("/", routes![index])
}

// fn main() {
//   let project = gitlab_project::get_project(String::from("reiscylla/cassie"));
//   println!("{}", project.name);
//   println!("{}", project.readme_url);
// }
