import z from "zod";

export const WyomingVariantConfig = z.object({
  equality: z.boolean().optional(),
});
export type WyomingVariantConfig = z.infer<typeof WyomingVariantConfig>;
