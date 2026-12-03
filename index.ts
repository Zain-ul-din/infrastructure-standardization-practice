import { RandomsFrontend } from "./services/frontend";
import { RandomsBackend } from "./services/backend";

function main() {
  new RandomsFrontend({
    name: "example",
    product: "devops-in-action",
  });

  new RandomsBackend({
    name: "example",
    product: "devops-in-action",
  });
}

main();
