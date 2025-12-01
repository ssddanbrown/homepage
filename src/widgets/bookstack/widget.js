import credentialedProxyHandler from "utils/proxy/handlers/credentialed";

const widget =  {
  api: "{url}/api/{endpoint}" ,
  proxyHandler: credentialedProxyHandler ,
  mappings:  {
    shelves:  {
      endpoint: "shelves",
      validate: ["total"],
      params: ["count"],
    },
    books:  {
      endpoint: "books",
      validate: ["total"],
      params: ["count"],
    },
    chapters:  {
      endpoint: "chapters",
      validate: ["total"],
      params: ["count"],
    },
    pages:  {
      endpoint: "pages",
      validate: ["total"],
      params: ["count"],
    },
  },
};

export default widget;