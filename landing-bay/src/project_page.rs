use dioxus::prelude::*;
use slate::data::Project;

// async fn fetch_project(
//   endpoint: String,
// ) -> Result<String, reqwest::Error> {
//   // ) -> Result<Project, reqwest::Error> {

//   reqwest::get(endpoint).await.unwrap().text().await
//   // .unwrap()
//   // .json::<slate::data::Project>()
//   // .await
// }

#[component]
pub fn Layout() -> Element {
  // let temp_project_name = "reiscylla/cassie";

  let project_css: Asset =
    asset!("/assets/style/project.css");

  let project = use_resource(move || async move {
    let endpoint =
      "http://127.0.0.1:3000/project/reiscylla%2Fcassie";

    reqwest::Client::new()
      // Since breed is read inside the async closure, the resource will subscribe to the signal
      // and rerun when the breed is written to
      .get(endpoint)
      .send()
      .await?
      // .json::<Project>()
      .text()
      .await
  });

  // let project = use_hook(|| slate::data::Project {
  //   name: "test".to_string(),
  //   url: "test".to_string(),
  //   last_activity: "test".to_string(),
  //   readme: "test".to_string(),
  // });

  rsx! {
    document::Stylesheet { href: project_css }

    if let Some(response) = &*project.read() {
      match response {
          Ok(proj) => rsx! {
          "{proj}"
          },
          Err(err) => rsx! {
            "Failed to fetch response: {err}"
            div { "body: {err.is_body()}" }
            div { "builder: {err.is_builder()}" }
            div { "decode: {err.is_decode()}" }
            div { "redirect: {err.is_redirect()}" }
            div { "request: {err.is_request()}" }
            div { "status: {err.is_status()}" }
            div { "timeout: {err.is_timeout()}" }
          },
      }
    } else {
      "Loading..."
    }
  }
  // div { class: "title", "{project:?}" }
  // div { class: "url", "{project.url}" }
  // div { class: "last_edited", "Last edited: {project.last_activity}" }
  // div { class: "readme", "{project.readme}" }
}
