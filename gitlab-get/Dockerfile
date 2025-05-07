FROM public.ecr.aws/docker/library/alpine:3.21.3

ENV GAIA_DIR=/opt/gaia
COPY ../target/install/bin/gitlab-get /bin/

EXPOSE 8000

ENV PATH ${GAIA_DIR}:${PATH}

ENTRYPOINT ["gitlab-get"]
