import {
  ComponentResource,
  CustomResourceOptions,
  getStack,
} from "@pulumi/pulumi";
import { RandomsDockerImageRepository } from "../resources/docker-image-repository";

type RandomsBackendArgs = {
  name: string;
  product: string;
};

export class RandomsBackend extends ComponentResource {
  constructor(args: RandomsBackendArgs, opts: CustomResourceOptions = {}) {
    const resourceName = `${args.product}-${args.name}`;
    super("pkg:index:RandomsBackend", resourceName, {}, opts);

    const repo = new RandomsDockerImageRepository(
      {
        name: args.name,
        product: args.product,
      },
      {
        parent: this,
      },
    );
  }
}
