#!/usr/bin/env node

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import yargs from "yargs";
import { configure, render } from "nunjucks";

type BuildDockerFileJson = {
  installCommand: string[];
  preInstallCommands: string[];
  postInstallCommands: string[];
};

type BuildJSON = {
  name: string;
  serviceType: string;
  dockerFile: BuildDockerFileJson;
  circleCI: any;
};

function readBuildConfig(filepath: string) {
  return JSON.parse(readFileSync(filepath, "utf-8")) as BuildJSON;
}

async function main() {
  const args = await yargs(process.argv.slice(2)).argv;
  const buildConfigFile = args["config"] as string;
  const buildConfig = readBuildConfig(buildConfigFile);

  configure("templates", { autoescape: true });
  const dockerFilRender = render("Dockerfile", buildConfig);
  writeFileSync("./DockerFile", dockerFilRender, "utf-8");

  const circleCiRender = render("circleci.yml", buildConfig);
  mkdirSync("./.circleci", { recursive: true });
  writeFileSync("./.circleci/config.yml", circleCiRender, "utf-8");
}

main();
