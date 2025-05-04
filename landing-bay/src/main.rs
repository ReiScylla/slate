use dioxus::prelude::*;

fn main() -> () {
  dioxus::launch(App);
}

#[component]
fn App() -> Element {
  static CSS: Asset = asset!("/assets/main.css");
  let mut count = use_signal(|| 0);

  rsx! {
    document::Stylesheet { href: CSS }
    div { "Hello, world!" }


    // gitlab_project::GitLabProject { project_id: 65288194 }
    div { class: "bg-red-100",
      button { onclick: move |_| count -= 10, "-10" }
      button { onclick: move |_| count -= 1, "-1" }
      "{count}"
      button { onclick: move |_| count += 1, "+1" }
      button { onclick: move |_| count += 10, "+10" }
    }

    ul {
      {(0..5).map(|i| rsx! {
      "{i}"
      })}
    }
  }
}

#[component]
fn Header() -> Element {
  rsx! {}
}
#[component]
fn Footer() -> Element {
  rsx! {}
}
