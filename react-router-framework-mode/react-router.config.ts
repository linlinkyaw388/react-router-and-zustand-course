import type { Config } from "@react-router/dev/config";

export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,                //false - csr

  async prerender(args) {               //ssg သုံးမယ်လို့ပြော။
    return ["/","/about","/contact"]
  },
} satisfies Config;
