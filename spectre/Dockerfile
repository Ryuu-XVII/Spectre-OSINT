# Release instructions:
  # 1. Update the version tag in the Dockerfile to match the version in Spectre/__init__.py
  # 2. Update the VCS_REF tag to match the tagged version's FULL commit hash
  # 3. Build image with BOTH latest and version tags
    # i.e. `docker build -t Spectre/Spectre:0.16.0 -t Spectre/Spectre:latest .`

FROM python:3.12-slim-bullseye AS build
WORKDIR /Spectre

RUN pip3 install --no-cache-dir --upgrade pip

FROM python:3.12-slim-bullseye
WORKDIR /Spectre

ARG VCS_REF= # CHANGE ME ON UPDATE
ARG VCS_URL="https://github.com/Spectre-project/Spectre"
ARG VERSION_TAG= # CHANGE ME ON UPDATE

ENV Spectre_ENV=docker

LABEL org.label-schema.vcs-ref=$VCS_REF \
      org.label-schema.vcs-url=$VCS_URL \
      org.label-schema.name="Spectre" \
      org.label-schema.version=$VERSION_TAG \
      website="https://Spectreproject.xyz"

RUN pip3 install --no-cache-dir Spectre-project==$VERSION_TAG

WORKDIR /Spectre

ENTRYPOINT ["Spectre"]
