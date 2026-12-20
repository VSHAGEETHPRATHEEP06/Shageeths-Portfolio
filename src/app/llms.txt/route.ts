import { llmsIndex, textResponse } from "@/lib/llms";

/** /llms.txt: a short plain-text index of the site for language models. */
export function GET() {
  return textResponse(llmsIndex());
}
