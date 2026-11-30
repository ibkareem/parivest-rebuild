const contentful = require('contentful');

export const client = contentful.createClient({
  space: process.env.CONTENTFUL_SPACE_ID || "eo4ll2dpibev",
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || "Paz3iKq5-hiYMF9yAXLYxZ7mBPdSj-LieN67xh4298s",
});

export const previewClient = contentful.createClient({
  host: 'preview.contentful.com',
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN,
});
