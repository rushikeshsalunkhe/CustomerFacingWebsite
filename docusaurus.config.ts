import { Config } from '@docusaurus/types';

const config: Config = {
  title: 'InnovativeLabs Pvt Ltd',
  tagline: 'Digital Solutions for Visitor Management & SaaS',

  url: 'https://your-innovativelabs-site.com',
  baseUrl: '/',
  favicon: 'img/favicon.ico',

  organizationName: 'innovativelabs', // Your GitHub org/user name.
  projectName: 'innovativelabs-website', // Repo name.

  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl:
            'https://github.com/innovativelabs/innovativelabs-website/edit/main/',
        },
        theme: {
customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'InnovativeLabs',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Product Docs',
        },
        {
          href: 'https://github.com/innovativelabs/innovativelabs-website',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Products',
              to: '/docs/products',
            },
            {
              label: 'Clients',
              to: '/docs/clients',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} InnovativeLabs Pvt Ltd.`,
    },
  },
};

export default config;
