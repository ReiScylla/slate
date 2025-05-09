pub fn url_escape_slashes(input: String) -> String {
  input.replace('/', "%2F")
}

#[cfg(test)]
mod tests {
  use super::*;

  #[test]
  fn empty() {
    let input = String::from("");
    let output = url_escape_slashes(input.clone());
    let expected = "";

    assert_eq!(output, expected)
  }

  #[test]
  fn simple_case() {
    let input = String::from("test/test");
    let output = url_escape_slashes(input.clone());
    let expected = "test%2Ftest";

    assert_eq!(output, expected)
  }

  #[test]
  fn no_slash() {
    let input = String::from("test");
    let output = url_escape_slashes(input.clone());
    let expected = "test";

    assert_eq!(output, expected)
  }
}
