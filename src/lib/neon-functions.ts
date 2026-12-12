import "server-only";

/** Invoke the deployed `hello` Neon Function. */
export async function callHelloFunction(): Promise<string> {
  const branchId = process.env.NEON_BRANCH_ID;
  const hostSuffix = process.env.NEON_FUNCTION_HOST_SUFFIX;
  if (!branchId || !hostSuffix) {
    throw new Error(
      "Neon Functions are not configured: NEON_BRANCH_ID / NEON_FUNCTION_HOST_SUFFIX are missing.",
    );
  }

  const url = `https://${branchId}-hello${hostSuffix}/`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Neon Function hello returned ${response.status}`);
  }
  return response.text();
}
