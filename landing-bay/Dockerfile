FROM public.ecr.aws/docker/library/alpine:3.21.3

ENV GAIA_DIR=/opt/gaia
COPY ../target/install/bin/landing-bay ${GAIA_DIR}/
COPY ../landing-bay/assets/* ${GAIA_DIR}/assets/
COPY ../landing-bay/Dioxus.toml ${GAIA_DIR}/

EXPOSE 8080

ENV PATH ${GAIA_DIR}:${PATH}

ENTRYPOINT ["landing-bay"]
