mod project;

#[macro_use]
extern crate rocket;

#[get("/")]
async fn index() -> String {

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
