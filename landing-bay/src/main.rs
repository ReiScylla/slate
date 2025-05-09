use dioxus::prelude::*;

mod project_page;

fn main() -> () {
  dioxus::launch(App);
}

#[component]
fn App() -> Element {
  static CSS: Asset = asset!("/assets/main.css");

  rsx! {
    document::Stylesheet { href: CSS }

    project_page::Layout {}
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
