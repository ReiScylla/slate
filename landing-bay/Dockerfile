FROM public.ecr.aws/docker/library/alpine:3.21.3

ENV SLATE_DIR=/opt/slate
COPY ../target/install/bin/landing-bay ${SLATE_DIR}/
COPY ../landing-bay/assets/* ${SLATE_DIR}/assets/
COPY ../landing-bay/Dioxus.toml ${SLATE_DIR}/

EXPOSE 8080

ENV PATH ${SLATE_DIR}:${PATH}

ENTRYPOINT ["landing-bay"]
