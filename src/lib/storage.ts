import "server-only";
import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const STORAGE_BUCKET = "assets";

let client: S3Client | undefined;

function getClient(): S3Client {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;
  if (!endpoint) {
    throw new Error(
      "Neon Object Storage is not configured: AWS_ENDPOINT_URL_S3 is missing.",
    );
  }

  client ??= new S3Client({
    endpoint,
    region: process.env.AWS_REGION ?? "us-east-2",
    forcePathStyle: true, // Neon Object Storage requires path-style addressing.
  });
  return client;
}

/** Store a JSON snapshot of a palette in the branch-scoped `assets` bucket. */
export async function putPaletteSnapshot(
  paletteId: number,
  data: unknown,
): Promise<{ key: string }> {
  const key = `palettes/${paletteId}.json`;
  await getClient().send(
    new PutObjectCommand({
      Bucket: STORAGE_BUCKET,
      Key: key,
      Body: JSON.stringify(data, null, 2),
      ContentType: "application/json",
      CacheControl: "private, max-age=300",
    }),
  );
  return { key };
}

/** A short-lived, signed download URL for a private object. */
export async function getObjectUrl(key: string): Promise<string> {
  return getSignedUrl(
    getClient(),
    new GetObjectCommand({ Bucket: STORAGE_BUCKET, Key: key }),
    { expiresIn: 3600 },
  );
}
