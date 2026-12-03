import { RandomsFrontend } from "./services/frontend";

function main() {
  new RandomsFrontend({
    name: "example",
    product: "devops-in-action",
  });
}

main();
