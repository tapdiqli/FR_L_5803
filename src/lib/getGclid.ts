export async function getGclid(
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
): Promise<string | undefined> {
  const params = await searchParams;
  return typeof params?.gclid === "string" ? params.gclid : undefined;
}
