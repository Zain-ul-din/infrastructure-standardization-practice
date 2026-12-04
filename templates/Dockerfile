FROM alpine:latest

ENV SERVICE_NAME "{{ name }}"
ENV SERVICE_TYPE "{{ serviceType }}"

{% for command in dockerFile.preInstallCommands %}
{{ command }}
{% endfor %}

RUN {{ dockerFile.installCommand }}

{% for command in dockerFile.postInstallCommands %}
{{ command }}
{% endfor %}

RUN "echo \"hello world"\"

