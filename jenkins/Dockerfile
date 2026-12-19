# Local Jenkins for this project: Jenkins + Docker CLI + the plugins the Jenkinsfile uses.
FROM jenkins/jenkins:lts-jdk21

USER root
# Docker CLI only: the containers themselves run in Docker Desktop on your Mac, through the mounted socket.
RUN apt-get update && apt-get install -y ca-certificates curl libatomic1 && \
    install -m 0755 -d /etc/apt/keyrings && \
    curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc && \
    chmod a+r /etc/apt/keyrings/docker.asc && \
    echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
      > /etc/apt/sources.list.d/docker.list && \
    apt-get update && apt-get install -y docker-ce-cli && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

USER jenkins
RUN jenkins-plugin-cli --plugins \
    workflow-aggregator \
    git \
    docker-workflow \
    junit \
    htmlpublisher \
    allure-jenkins-plugin \
    timestamper
