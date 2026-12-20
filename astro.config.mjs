// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import astroBrokenLinksChecker from 'astro-broken-links-checker';
import playformCompress from '@playform/compress';
import compressor from 'astro-compressor';
import purgecss from 'astro-purgecss';

import { unified } from "@astrojs/markdown-remark";
import mdx from '@astrojs/mdx';
import rehypeMdxToc from "rehype-mdx-toc";
import rehypeSlug from "rehype-slug";
import rehypeExternalLinks from "rehype-external-links";
import react from '@astrojs/react';
import yaml from '@rollup/plugin-yaml';

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Merienda',
      cssVariable: '--font-merienda',
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Nunito Sans',
      cssVariable: '--font-nunito-sans',
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Oswald',
      cssVariable: '--font-oswald',
    },
  ],
  markdown: {
    processor: unified({
      rehypePlugins: [
        rehypeSlug,
        rehypeMdxToc, 
        [
          rehypeExternalLinks,
          {
            target: "\_blank",
            rel: ["noopener", "noreferrer", "external"],
          },
        ],
      ]
    }),
  },
  integrations: [
    mdx(),
    react(),
    astroBrokenLinksChecker({
      checkExternalLinks: false,
      throwError: true,
    }),
    purgecss(),
    playformCompress(),
    compressor(),
  ],
  vite: {
    plugins: [yaml()],
  },
});
