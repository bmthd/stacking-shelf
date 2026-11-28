import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "stacking-shelf",
    compatibilityDate: "2026-11-04",
    observability: { enabled: true },
    // 重複コンテンツを避けるため workers.dev とプレビュー URL は使わず、独自ドメインだけで公開する
    workersDev: false,
    previewUrls: false,
    domains: ["stacking-shelf.bmth.dev"],
  },
} satisfies CloudflareConfig;
