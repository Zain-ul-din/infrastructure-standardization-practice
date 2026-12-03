import {
  ComponentResource,
  CustomResourceOptions,
  getStack,
} from "@pulumi/pulumi";
import { RandomsBucket } from "../resources/bucket";

type RandomsFrontendArgs = {
  name: string;
  product: string;
};

export class RandomsFrontend extends ComponentResource {
  constructor(args: RandomsFrontendArgs, opts: CustomResourceOptions = {}) {
    const resourceName = `${args.product}-${args.name}`;
    super("pkg:index:RandomsFrontend", resourceName, opts);

    const stack = getStack();
    const source = new RandomsBucket(
      { name: args.name, product: args.product, public: true },
      {
        parent: this,
      },
    );
  }
}
