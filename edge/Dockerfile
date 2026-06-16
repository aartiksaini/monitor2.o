# syntax=docker/dockerfile:1

FROM kerberos/agent:latest

USER root

# Replace existing UI
RUN rm -rf /home/agent/www
COPY agent_www/www /home/agent/www
RUN chown -R root:root /home/agent/www
