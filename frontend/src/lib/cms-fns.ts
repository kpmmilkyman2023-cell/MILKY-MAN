import { createServerFn } from "@tanstack/react-start";
import { getCMSContent, saveCMSContent, type CMSContent } from "./cms-db";

export const getCmsContentFn = createServerFn({ method: "GET" }).handler(
  async () => {
    return getCMSContent();
  },
);

export const updateCmsContentFn = createServerFn({ method: "POST" })
  .validator((data: CMSContent) => data)
  .handler(async ({ data }) => {
    try {
      const success = saveCMSContent(data);
      return {
        success,
        error: success ? undefined : "Failed to save data to disk",
      };
    } catch (e) {
      return { success: false, error: (e as Error).message };
    }
  });
