import * as pulumi from "@pulumi/pulumi";
import { s3 } from "@pulumi/aws";

type RandomsBucketArgs = {
  name: string;
  product: string;
  public?: boolean;
};

export class RandomsBucket extends pulumi.ComponentResource {
  constructor(
    args: RandomsBucketArgs,
    opts: pulumi.CustomResourceOptions = {},
  ) {
    const resourceName = `${args.product}-${args.name}`;
    super("pkg:index:RandomsBucket", resourceName, {}, opts);

    const stack = pulumi.getStack();
    const bucketName = `${resourceName}-${stack}`;

    const bucketArgs: s3.BucketArgs = {
      bucket: bucketName,
      tags: {
        Environment: stack,
      },
    };

    const bucket = new s3.Bucket(args.name, bucketArgs, { parent: this });

    if (args.public) {
      new s3.BucketAcl(
        args.name,
        {
          bucket: bucket.id,
          acl: "public-read",
        },
        { parent: this },
      );

      new s3.BucketWebsiteConfiguration(
        args.name,
        {
          indexDocument: {
            suffix: "index.html",
          },
          errorDocument: {
            key: "error.html",
          },
          routingRules: [
            {
              condition: {
                keyPrefixEquals: "docs/",
              },
              redirect: {
                replaceKeyPrefixWith: "documents/",
              },
            },
          ],
          bucket: bucket.id,
        },
        { parent: this },
      );
    }

    if (!args.public) {
      new s3.BucketPublicAccessBlock(
        args.name,
        {
          bucket: bucket.id,
          blockPublicAcls: true,
          blockPublicPolicy: true,
          ignorePublicAcls: true,
          restrictPublicBuckets: true,
        },
        {
          parent: this,
        },
      );
    }
  }
}
