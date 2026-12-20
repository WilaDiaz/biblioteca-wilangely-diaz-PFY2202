Object.assign(
  global,
  require("node:util").TextEncoder
    ? {
        TextEncoder: require("node:util").TextEncoder,
        TextDecoder: require("node:util").TextDecoder,
      }
    : {},
  require("node:stream/web"),
  { BroadcastChannel: require("node:worker_threads").BroadcastChannel },
);
const { fetch, Response, Request, Headers, FormData } = require("undici");
Object.assign(global, { fetch, Response, Request, Headers, FormData });
