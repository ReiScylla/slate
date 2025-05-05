FROM public.ecr.aws/docker/library/alpine:3.21.3

COPY ../target/install/bin/gitlab-get /bin/gitlab-get

EXPOSE 8000

ENTRYPOINT ["gitlab-get"]
