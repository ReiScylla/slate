FROM public.ecr.aws/docker/library/alpine:3.21.3

ENV SLATE_DIR=/opt/slate
COPY ../target/install/bin/gitlab-get /bin/

EXPOSE 8000

ENV PATH ${SLATE_DIR}:${PATH}

ENTRYPOINT ["gitlab-get"]
