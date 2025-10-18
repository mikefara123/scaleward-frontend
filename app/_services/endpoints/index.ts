import accounts from "./accounts";
import billings from "./billings";
import common from "./common";
import core from "./core";
import { environmentVariablesEndpoints } from "./environment-variables";
import { githubEndpoints } from "./github";
import { knowledgeBaseEndpoints } from "./knowledge-base";
import onboarding from "./onboarding";
import packages from "./packages";
import projects from "./projects";
import requestStatusHistory from "./request-status-history";
import requests from "./requests";
import stripe from "./stripe";
import taskStatusHistory from "./task-status-history";
import tasks from "./tasks";
import tickets from "./tickets";

const endpoints = {
  accounts,
  projects,
  packages,
  common,
  billings,
  tasks,
  stripe,
  requests,
  requestStatusHistory,
  taskStatusHistory,
  onboarding,
  tickets,
  core,
  github: githubEndpoints,
  knowledgeBase: knowledgeBaseEndpoints,
  environmentVariables: environmentVariablesEndpoints,
};

export default endpoints;
