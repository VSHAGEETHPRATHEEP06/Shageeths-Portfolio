import { llmsFull, textResponse } from "@/lib/llms";

/** /llms-full.txt: everything on the site as plain text. */
export function GET() {
  return textResponse(llmsFull());
}
