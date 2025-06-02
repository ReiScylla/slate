use dioxus::prelude::*;
use gitlab_get::project::{self, get_project};
use slate::data::Project;

#[component]
pub fn Layout() -> Element {
  // let temp_project_name = "reiscylla/cassie";

  let project_css: Asset =
    asset!("/assets/style/project.css");

  let mut project_name = use_signal(|| "".to_string());
  let mut project_url = use_signal(|| "".to_string());
  let mut project_last_activity =
    use_signal(|| "".to_string());
  let mut project_readme = use_signal(|| "".to_string());

  let _ = use_future(move || async move {
    let project =
      get_project("reiscylla/cassie".into()).await.unwrap();
    project_name.set(project.name);
    project_url.set(project.url);
    project_last_activity.set(project.last_activity);
    project_readme.set(project.readme);
  });

  rsx! {
    document::Stylesheet { href: project_css }
    div { {project_name} }
    div { {project_url} }
    div { {project_last_activity} }
    br {}
    div { {project_readme} }
  }
}
