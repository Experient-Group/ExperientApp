export default function errorMessageUtil(e: unknown): string {
  if (e instanceof Error) return e.message;
  return String(e);
}
