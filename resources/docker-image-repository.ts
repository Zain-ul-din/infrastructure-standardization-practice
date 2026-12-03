import * as pulumi from "@pulumi/pulumi";
import { ecr } from "@pulumi/aws";

type RandomsDockerImageRepositoryArgs = {
  name: string;
  product: string;
};

export class RandomsDockerImageRepository extends pulumi.ComponentResource {
  constructor(
    args: RandomsDockerImageRepositoryArgs,
    opts: pulumi.CustomResourceOptions = {},
  ) {
    const resourceName = `${args.product}-${args.name}`;
    super("pkg:index:RandomsDockerImageRepository", resourceName, {}, opts);

    const repo = new ecr.Repository(
      args.name,
      {
        name: resourceName,
        imageScanningConfiguration: {
          scanOnPush: true,
        },
        imageTagMutability: "MUTABLE",
      },
      { parent: this },
    );
  }
}
