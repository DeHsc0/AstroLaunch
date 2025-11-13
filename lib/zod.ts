import { z } from "zod"

const TokenCreationSchema = z.object({
  tokenName : z.string().min(1).max(32),
  symbol : z.string().min(1).max(10),
  description : z.string().max(1000).optional(),
  decimals : z.coerce.number().min(0).max(9),
  initialSupply : z.coerce.number().min(0).max(10000000),
});

export {TokenCreationSchema}