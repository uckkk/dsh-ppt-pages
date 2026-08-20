import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "PPT页数建议";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "ppt_pages",
    description: "PPT页数建议：按参数精确计算，返回详细结果。",
    parameters: {"minutes":{"type":"number","required":true,"description":"演讲时长（分钟）"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const minutes = Number(a.minutes);
  const pages = Math.ceil(minutes / 2);
  return { output: { minutes, suggested_pages: pages, note: "演讲每页约1-2分钟，10分钟汇报建议5-8页，20分钟建议10-15页。宁可少而精，别照稿念。" } };
})(args),
  }));
}

export { apply, inject, name };
