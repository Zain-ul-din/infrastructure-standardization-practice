import { RandomsBucket } from "./resources/bucket";

function main() {
  new RandomsBucket({
    name: "example",
    product: "devops-in-action",
  });
}

main();
