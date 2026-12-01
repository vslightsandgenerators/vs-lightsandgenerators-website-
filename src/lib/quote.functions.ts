import { createServerFn } from "@tanstack/react-start";
import { quoteSchema } from "./quote-validation";
export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator(quoteSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { website: _website, ...payload } = data;
    const result = await supabaseAdmin.rpc("submit_quote", { p_payload: payload });
    if (result.error) {
      if (result.error.message.includes("Too many requests"))
        throw new Error("Too many requests. Please try again in an hour.");
      throw new Error("Your request could not be saved. Please try again.");
    }
    return { id: result.data };
  });
