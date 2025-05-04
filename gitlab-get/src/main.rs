mod gitlab_project;

#[macro_use]
extern crate rocket;

#[get("/")]
async fn index() -> String {
  let project = gitlab_project::get_project(
    "reiscylla/cassie".to_owned(),
  )
  .await;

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
