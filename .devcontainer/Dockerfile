FROM public.ecr.aws/docker/library/rust:bookworm

ARG USERNAME

RUN apt update && \
  apt install -y \
  libwebkit2gtk-4.1-dev \
  build-essential \
  curl \
  wget \
  file \
  libxdo-dev \
  libssl-dev \
  libayatana-appindicator3-dev \
  librsvg2-dev \
  lsof

RUN useradd -ms /bin/bash $USERNAME

USER $USERNAME
RUN cargo install cargo-binstall && \
  cargo binstall dioxus-cli && \
  rustup component add rustfmt
