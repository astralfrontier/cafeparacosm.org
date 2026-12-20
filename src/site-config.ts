import { mergeDeepRight } from 'ramda';

export interface SiteBlogConfig {
  enabled?: boolean;
  pagesize?: number;
}

export interface SiteConfig {
  name: string;
  description: string;
  blog?: SiteBlogConfig;
}

import data from './site-config.yaml';
const siteConfig = data as SiteConfig;

const DEFAULTS: Partial<SiteConfig> = {
  blog: {
    enabled: false,
    pagesize: 10
  }
}

export default mergeDeepRight(DEFAULTS, siteConfig);

//export default siteConfig;
