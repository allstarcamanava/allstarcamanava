import { createClient } from "tinacms/dist/client";
import { queries } from "./types";
export const client = createClient({ url: 'http://localhost:4001/graphql', token: '3295abf1d4eb0dcfbe8662ef0473892a2759e67c', queries,  });
export default client;
  