// Single source of truth for the /uk/articles section.
//
// Same shape and exports as content/articles.tsx (the /articles section), for
// articles written for small business owners in the United Kingdom. The section's
// routing, language tags and build output are described in content/sections.ts;
// this file only holds the entries. Block/FAQ shapes and the inline
// markdown-link helpers are shared with every collection via content/shared.tsx.
//
// The collection starts empty. While it is empty the section index renders a
// "nothing here yet" state and is left out of prerendering and the sitemap, and
// adding the first article is just pushing an entry into `articles` below.

import { ContentBlock, ContentFaq } from "../shared";
import type { Article as BaseArticle } from "../articles";

export type ArticleBlock = ContentBlock;
export type ArticleFaq = ContentFaq;

/** The same entry shape as the /articles section (see content/articles.tsx). */
export type Article = BaseArticle;

export const articles: Article[] = [
  {
    slug: "ecommerce-website-costs-in-the-uk",
    title: "Ecommerce Website Costs in the UK",
    metaTitle: "Ecommerce Website Costs in the UK | All Done Sites",
    description:
      "What an ecommerce website costs in the UK depends on build type, design, catalogue size and integrations. See what moves the price and what to ask for.",
    summary:
      "How UK online shop pricing works: the type of build, what drives development cost, the running costs after launch and the questions that make quotes comparable.",
    category: "Pricing",
    readMins: 9,
    intro:
      "Planning an online shop in the UK, and wondering what it should cost? This article is for small business owners who want a straight answer before they ask anyone for a quote.",
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    author: {
      name: "Jonathan Avis",
      url: "https://www.linkedin.com/in/jonathan-avis-0503a6201/",
    },
    blocks: [
      { p: "Prices vary too widely for one figure to mean much. So this guide shows what sets the price instead: the type of build, the features you need and the running costs that follow launch. You will also get the questions that make quotes comparable." },
      { h2: "The short answer: how much does an ecommerce website cost in the UK?" },
      { p: "An ecommerce website in the UK costs anywhere from almost nothing to a serious capital project, and the gap comes down to how the shop is built. A store on a hosted platform with a ready-made theme sits at the low end. A fully custom build with bespoke features and third-party integrations sits at the top. Most small businesses land somewhere in between." },
      { p: "We have left exact prices out of this guide on purpose. Any single number you see online hides what it includes, and that is where quotes go wrong. Instead, you will get what moves the price and what to ask for." },
      { p: "Each build type comes with its own quote lines, so you can price your shop by asking for each one:" },
      { ul: [
        "**DIY on a hosted platform:** a monthly plan, a payment fee on each sale and any paid apps. There is no project fee.",
        "**Designer-built on a hosted platform:** a one-off project fee for setup and design, then the same monthly plan, payment fees and apps.",
        "**Self-hosted open source:** a project fee for the build, then hosting, a domain and a maintenance retainer (or your own time for updates).",
        "**Fully custom:** the largest project fee, then hosting and a support retainer for fixes and changes.",
      ] },
      { p: "Get a price for every line that applies to you. Add up the one-off fees and a year of the recurring ones, and you have a figure you can compare." },
      { p: "As a rough guide, your cost depends on four things:" },
      { ul: [
        "**Platform:** a hosted builder, an open-source system or a custom build.",
        "**Design:** a standard theme, a customised theme or a fully bespoke layout.",
        "**Catalogue size:** a handful of products is a different job from thousands of variants.",
        "**Integrations:** payments, stock, accounting, shipping and marketing tools all add work.",
      ] },
      { p: "There are also two costs to keep apart. The build is what you pay to get the shop live. Running costs are what you pay every month or year to keep it live, secure and selling. Our guide to [monthly versus upfront website pricing](/guides/monthly-vs-upfront-website-cost/) explains how those two models compare." },
      { p: "The sections below break each of these down." },
      { h2: "Ecommerce website prices in the UK by type of build" },
      { p: "Build type is the biggest single factor in what you pay. Most UK online shops fall into one of four groups, and each one shifts cost between the upfront build and the monthly bill." },
      { ul: [
        "**Hosted platform, DIY:** you pick a template on a platform such as Shopify, add your products and launch. Setup cost is low. You pay a monthly plan, plus transaction fees and paid apps.",
        "**Hosted platform, designer-built:** a freelancer or agency customises the theme, sets up payments and shipping, and migrates your products. Expect a project fee on top of the monthly plan.",
        "**Self-hosted open source:** WooCommerce on WordPress is the common choice. You control more, but you also own hosting, security updates and plugin upkeep. Our comparison of [custom-coded and WordPress websites](/guides/custom-coded-vs-wordpress-website/) covers those trade-offs.",
        "**Fully custom build:** a developer writes the shop from scratch. This suits unusual products, complex pricing or heavy integrations. It is the most expensive route, and it is rarely the right first step.",
      ] },
      { p: "Quotes also differ in what they include. Ask whether copywriting, product uploads, photography, training and a post-launch support period sit inside the price or come as extras." },
      { callout: {
        title: "Compare like with like",
        body: "Two quotes for the same shop can be far apart because one includes data migration and testing and the other does not. Ask for a line-by-line scope before comparing totals.",
      } },
      { h2: "What drives ecommerce website development cost in the UK" },
      { p: "Most of the price comes down to a handful of decisions. Know them before you ask for quotes, and you can compare suppliers fairly." },
      { ul: [
        "**Number of products:** a shop with twenty items is a different job from one with two thousand. Importing, categorising and photographing stock all take time.",
        "**Design:** a customised template is quicker than a bespoke design built around your brand. Bespoke work costs more, and it shows.",
        "**Features:** product variants, subscriptions, discount rules, customer accounts and wishlists each add build and testing time.",
        "**Integrations:** connecting the shop to accounting software, stock systems, couriers or a marketing platform is often where quotes grow.",
        "**Payments and shipping:** UK VAT, delivery zones and the payment providers you accept all need setting up properly.",
        "**Content:** product descriptions, photos and policy pages have to come from somewhere. Writing them yourself saves money. Paying for them does not.",
        "**Who builds it:** a freelancer, an agency and a do-it-yourself builder sit at very different points on the price scale.",
      ] },
      { p: "Hosting and upkeep also change the picture. Our guide to [what hosting and maintenance include](/guides/whats-included-in-website-hosting-and-maintenance/) shows what a quote should cover." },
      { p: "Ask every supplier for a written list of what is in and what is out. A cheap quote that leaves out integrations, content and training is rarely cheap for long." },
      { h2: "How much does it cost to start an ecommerce website, including running costs?" },
      { p: "The build price is only the first bill. Once the shop is live, a set of monthly and yearly costs starts, and quotes often leave them out. Ask for them before you sign." },
      { p: "Here is what usually recurs after launch:" },
      { ul: [
        "**Platform fees:** hosted builders charge a monthly plan, and higher plans unlock more features.",
        "**Payment processing:** card payments carry a fee on every sale, usually a small percentage and often a fixed amount per transaction as well.",
        "**Domain and hosting:** a domain renews on a yearly or multi-year cycle, and self-hosted shops pay for hosting on top.",
        "**Apps and plugins:** reviews, subscriptions, shipping tools and email marketing often carry their own subscriptions.",
        "**Maintenance:** updates, backups and security checks either cost you time or a monthly retainer.",
        "**Product photography and content:** new stock needs new images and descriptions.",
      ] },
      { p: "Then there are the costs outside the website. Stock, packaging, postage and marketing usually outweigh the site itself, so budget for them separately." },
      { p: "A sensible way to think about it is a one-off build plus a monthly running cost. Add twelve months of running costs and a modest allowance for changes to the build price to see what year one really costs. A cheap build with heavy monthly fees can end up dearer than a pricier build with lower monthly costs." },
      { p: "Start small if you are unsure. Launch with a handful of products, prove that people buy, and add features as sales justify them." },
      { h2: "How much should an ecommerce website cost for your business?" },
      { p: "It should cost what your catalogue, your sales volume and your appetite for DIY justify. Nothing more." },
      { p: "Start with where you are:" },
      { ul: [
        "**Testing an idea:** use a hosted platform with a ready-made theme. Keep the build cost low until sales prove the product.",
        "**Selling steadily:** pay for a designer to set up the theme, product pages and checkout properly. Conversion matters more than novelty here.",
        "**Scaling or complex:** custom features, integrations and stock systems justify a bigger build. Make sure each one earns its place.",
      ] },
      { p: "Whatever the tier, ask every supplier the same questions. What is included in the build price? Who owns the domain, the store account and the content? What are the monthly platform, payment and support fees?" },
      { p: "A quote that cannot answer those is not comparable with one that can. Our guide to [how much a small business website costs](/articles/how-much-does-a-small-business-website-cost/) explains how to line quotes up." },
      { p: "Then check the sum yourself, using the year-one total from the running costs section above. That total, not the headline build price, is what the shop costs you." },
      { p: "Be wary of any price that sounds too good, and of any that cannot be itemised. A fair quote is one you can read line by line." },
      { h2: "Putting the cost in context" },
      { p: "There is no single price for a UK online shop, and a headline figure on its own tells you very little. What you pay follows your platform, your design, the size of your catalogue and the tools the shop has to connect to." },
      { p: "Judge a quote by its scope, not its total. The year-one total set out in the running costs section is the number that matters. If you are unsure, launch small and grow the shop as sales justify it." },
      { p: "All Done Sites builds and maintains online shops for small businesses, so if you would like a scoped quote for yours, get in touch and tell us what you plan to sell." },
    ],
    faqs: [
      {
        q: "How much does an ecommerce website cost in the UK?",
        a: "It depends on the type of build, the design, the catalogue size and the integrations. A themed store on a hosted platform sits at the low end, and a fully custom build sits at the top.",
      },
      {
        q: "What is the cheapest way to start an online shop?",
        a: "A hosted platform with a ready-made theme, set up by you, keeps the build cost lowest. You still pay a monthly plan, payment fees and any paid apps.",
      },
      {
        q: "What running costs should I expect after launch?",
        a: "Expect platform fees, payment processing, domain renewal, hosting on self-hosted shops, apps and plugins, and maintenance. Photography and content for new stock add to that.",
      },
      {
        q: "Why do two quotes for the same shop differ so much?",
        a: "Usually the scope differs. One quote may include data migration, testing, content and training, while the other leaves them out as extras.",
      },
      {
        q: "Should I choose a custom build for my first shop?",
        a: "Rarely. A custom build suits unusual products, complex pricing or heavy integrations, but it is the most expensive route and not often the right first step.",
      },
      {
        q: "How do I work out what my shop will really cost?",
        a: "Add the build price, twelve months of running costs and a modest allowance for changes. That total is the real cost, not the headline build price.",
      },
    ],
  },
];

export function getArticle(slug: string | undefined): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/**
 * Related articles, mirroring content/articles.tsx. With zero (or one) articles
 * there is nothing to link, so this simply returns an empty list.
 */
export function getRelatedSlugs(_slug: string): string[] {
  return [];
}
