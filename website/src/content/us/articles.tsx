// Single source of truth for the /us/articles section.
//
// Same shape and exports as content/articles.tsx (the /articles section), for
// articles written for small business owners in the United States. The section's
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
    slug: "ai-search-optimization-near-me",
    title: "AI Search Optimization Near Me",
    metaTitle: "AI Search Optimization Near Me | All Done Sites",
    description:
      "AI search optimization near me explained: what local providers do, how it differs from local SEO, what it costs and when to do it yourself.",
    summary:
      "What AI search optimization means for a local business, how it differs from local SEO, what a provider should do, what it costs and when to do it yourself.",
    category: "Getting started",
    readMins: 8,
    intro:
      "Searching for AI search optimization near me usually means one thing. You want to know whether a local provider can get your business recommended by tools like ChatGPT, and whether it is worth paying for.",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    author: {
      name: "Jonathan Avis",
      url: "https://www.linkedin.com/in/jonathan-avis-0503a6201/",
    },
    blocks: [
      { p: "This article is for owners of local service businesses who are weighing that up. It explains what the work involves, how it differs from the local SEO you may already know, what a provider should actually do, how pricing and results work, and how to choose between hiring and doing it yourself." },
      { h2: "The short answer" },
      { p: "AI search optimization near me means getting your local business named in the answers that ChatGPT, Google's AI Overviews and similar tools give when people ask for a nearby service. A good provider fixes your Google Business Profile, your website, your listings and your reviews so those tools can find you and trust you. Most of this is local SEO with a few extra jobs on top." },
      { p: "You can hire someone or do much of it yourself. It depends on your time and how competitive your area is." },
      { p: "Here is what to expect:" },
      { ul: [
        "**What it is:** clearer, more consistent information about your business, in the places AI tools read.",
        "**What it is not:** a trick that guarantees a recommendation.",
        "**Who it suits:** businesses that customers find by asking for \"the best\" or \"a good\" service in their town.",
        "**How long it takes:** usually months, not days, and results vary.",
      ] },
      { p: "The sections below explain each point. If you are comparing providers, our guide to [AI search optimization services and specialists](/articles/ai-search-optimisation-services-and-specialists/) covers how agencies and freelancers differ." },
      { h2: "What AI search optimization actually means for a local business" },
      { p: "When someone asks ChatGPT or Google's AI Overviews for \"a good plumber in Austin\", the tool writes a short answer. It names a few businesses. Yours is either in that answer or it is not." },
      { p: "Optimizing for this means making your business easy for those tools to find, understand and trust. They read your website, your Google Business Profile, your reviews and mentions on other sites. Then they decide who to recommend." },
      { p: "In practice, the work usually covers four things:" },
      { ul: [
        "**Clear service pages:** one page per service and area, written in plain words about what you do and where.",
        "**Consistent details:** the same name, address, phone number and hours everywhere you are listed.",
        "**Real reviews:** recent, specific ones that mention the service and the town.",
        "**Direct answers:** short, honest replies on your site to the questions customers actually ask.",
      ] },
      { p: "None of this guarantees a mention. The tools change how they pick sources, and nobody outside them can promise a result. A provider who does is selling you something." },
      { h2: "AI search optimization vs traditional SEO: what changes and what does not" },
      { p: "Traditional SEO and AI search optimization share most of their foundations. If your basics are weak, neither will help you. Think of AI search as an extra layer on top of good local SEO, not a replacement for it." },
      { p: "What stays the same:" },
      { ul: [
        "**Your website:** it still needs clear service pages, fast loading and a mobile-friendly layout.",
        "**Your Google Business Profile:** accurate hours, categories and your service area still matter.",
        "**Reviews:** recent, genuine reviews still build trust with people and with the tools that read them.",
        "**Consistent details:** your name, address and phone number should match everywhere they appear.",
      ] },
      { p: "What changes:" },
      { ul: [
        "**The goal:** you are aiming to be named in an answer, not just to rank in a list of links.",
        "**The wording:** people ask full questions, so your pages should answer them in plain language.",
        "**The sources:** AI tools pull from your site, directories, reviews and mentions elsewhere, so a wider footprint helps.",
        "**The measuring:** a click is no longer the only sign of success. Someone may see your name and call you directly.",
      ] },
      { h2: "What a local AI search optimization service should do for you" },
      { p: "A good service does concrete, checkable work on your business details. It does not sell you a mystery score. Ask for a list of what will be done, and expect most of the items below." },
      { ul: [
        "**Audit first:** it asks ChatGPT, Google's AI Overviews and similar tools the questions your customers ask, and records whether your business is named.",
        "**Listing cleanup:** your Google Business Profile, name, address and phone number are corrected and made to match everywhere they appear.",
        "**Service pages:** each service and town you cover gets a clear page that says plainly what you do and where.",
        "**Reviews:** it helps you earn genuine reviews and reply to them. It never buys or fakes them.",
        "**Structured data:** it adds markup so machines can read your hours, services and location.",
        "**Re-testing:** it repeats the audit on a schedule and shows you what changed.",
      ] },
      { p: "Be wary of anyone who guarantees a position in AI answers. Your results can shift from one week to the next." },
      { h2: "What it costs and what results to expect" },
      { p: "Prices vary a lot, so ask for a written quote rather than trusting a headline rate. For a typical local business, the cost usually depends on three things:" },
      { ul: [
        "**Number of locations:** each branch or service area adds work.",
        "**Starting condition:** messy listings and an outdated site take longer to fix.",
        "**Ongoing support:** a one-time cleanup costs less than a monthly retainer.",
      ] },
      { p: "Be wary of any provider who quotes before looking at your business details. A fair quote lists the tasks, how often they repeat and what you receive each month." },
      { p: "Results are slower and less predictable than a paid ad. Fixing your listings and site content can take effect within weeks, but being recommended more often usually takes months." },
      { p: "Track it yourself. Ask the same few \"best near me\" questions in each tool every month and note whether your business appears." },
      { h2: "How to choose a provider near you, and when to do it yourself" },
      { p: "Start with the basics. If your listings, hours and service pages are wrong or thin, fix those first. That work is free apart from your time, and any provider will need it done anyway." },
      { p: "Do it yourself if you have one location, a handful of services and an afternoon a month to spare. Hire help if you cover several areas, run multiple branches or have no time to keep details consistent." },
      { p: "When you compare providers, ask for these:" },
      { ul: [
        "**A written scope:** which listings, pages and profiles they will change, and which they will not touch.",
        "**Proof of past work:** named local clients you can contact, not a screenshot of a score.",
        "**Honest timing:** a provider who promises to get you recommended by next month is guessing.",
        "**Ownership:** your accounts, your site and your content stay yours if you leave.",
      ] },
      { p: "Get the same brief quoted by two or three providers, then compare the scopes line by line. Before you do, our guide to [what AI search optimization specialists charge and what to check before hiring one](/articles/ai-search-optimisation-services-and-specialists/) is worth a read. If you have no website yet, [getting a website for your small business](/guides/how-to-get-a-website-for-your-small-business/) comes first." },
      { h2: "Where this leaves you" },
      { p: "Getting named by AI tools rests on ordinary groundwork: accurate listings, clear pages and genuine reviews. A provider can speed that up. If you have one location and a little time each month, you may not need one at all." },
      { p: "Either way, the website is the part everything else points back to. All Done Sites builds and maintains small business websites, so if yours needs building or fixing before any of this will work, ask us about it. Just send us a short description of your business and the services you offer." },
    ],
    faqs: [
      {
        q: "What does AI search optimization near me mean?",
        a: "It means making your local business easy for AI tools to find and trust, so they name you when someone asks for a nearby service. The work centers on your website, Google Business Profile, listings and reviews.",
      },
      {
        q: "Can a provider guarantee my business will be recommended?",
        a: "No. Nobody outside the AI tools controls what they say, and the way they pick sources changes. Treat any guarantee as a warning sign.",
      },
      {
        q: "How is it different from traditional SEO?",
        a: "Most foundations are the same. The difference is the goal: being named in an answer rather than ranking in a list of links, and drawing on a wider set of sources.",
      },
      {
        q: "How long does it take to see results?",
        a: "Listing and site fixes can take effect within weeks. Being recommended more often usually takes months, and results vary.",
      },
      {
        q: "How much does it cost?",
        a: "It depends on your number of locations, the state of your listings and site, and whether you want a one-time cleanup or monthly support. Ask for a written quote that lists the tasks.",
      },
      {
        q: "Can I do it myself?",
        a: "Often, yes, if you have one location and a handful of services. Fix your listings, hours and service pages first, then test the same questions in each tool every month.",
      },
    ],
  },
  {
    slug: "web-design-agencies-near-me",
    title: "Web Design Agencies Near Me",
    metaTitle: "Web Design Agencies Near Me | All Done Sites",
    description:
      "Looking for a web design agency near you? Compare studios, firms and freelancers, see what moves a quote, and run the checks to do before you sign.",
    summary:
      "What local web design agencies, studios, firms and freelancers offer, how design differs from development, what affects a quote, and what to check before signing.",
    category: "Getting started",
    readMins: 8,
    intro:
      "Searching \"web design agency near me\" returns a long list and very little to separate one name from the next. This article is for South African small business owners who need to pick one. It explains what the different kinds of local provider do, which skills your project needs, what moves a quote up or down, and what to check before you commit.",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    author: {
      name: "Jonathan Avis",
      url: "https://www.linkedin.com/in/jonathan-avis-0503a6201/",
    },
    blocks: [
      { h2: "The short answer: how to find the best web design agency near you" },
      { p: "The best web design agency near you is the one that has built a site like yours, shows you live examples, and agrees a written scope and price before work starts. Distance matters less than that. A good local web design company can sit in your city or three provinces away." },
      { p: "Start with a shortlist of three. Search \"web design agency near me\" on Google Maps, then read the reviews, not just the star rating. Look for reviews that mention delivery dates, communication and what happened after launch." },
      { p: "Next, open each agency's portfolio and visit the live sites. Check that they load quickly on your phone. If an agency's own site is slow or out of date, take that as a warning." },
      { p: "Then send all three the same short brief and compare the replies. A useful answer names what is included, what is extra and what you will pay every month. A vague answer is a reason to move on." },
      { p: "Whether you need a design studio, a development company or a freelancer depends on what you are building. The sections below cover that, what moves the price, and the checks to run before you sign." },
      { h2: "Agency, studio, firm or freelancer: what local web designers near you actually offer" },
      { p: "These words get used loosely. A \"web design studio near me\", a \"web design firm near me\" and a \"website designing company\" can be the same two-person team, so judge the people, not the label. What matters is who does the work, and who answers the phone when something breaks." },
      { ul: [
        "**Freelancer:** one person who designs, builds and often maintains your site. Many web page designers near you work this way. Usually the lowest price and the most direct contact. The risk is that your site depends on one person's availability.",
        "**Studio:** a small team, typically a designer, a developer and someone handling projects. A good fit for most small businesses that want a custom look without a big-company process.",
        "**Agency or firm:** larger teams with separate roles for design, development, copywriting and search. Useful for complex projects. Often more than a small business needs.",
        "**Website builder service:** someone who sets up a template platform for you. Quick, but you get less control over the result.",
      ] },
      { p: "Local does not guarantee better. A designer in your city can still be slow, and one in another province can be excellent. The upside of nearby is easy meetings and some knowledge of your market." },
      { p: "For a closer comparison of the options, see our guide to [website designers for small business near you](/articles/website-designers-for-small-business-near-me/)." },
      { h2: "Web design vs web development: which kind of company near you do you need?" },
      { p: "Most small businesses need both, and most local companies offer both. The labels still matter, because they tell you what a quote does and does not cover." },
      { ul: [
        "**Web design:** how the site looks and how a visitor moves through it. Layout, colours, images, page structure and the wording on each page.",
        "**Web development:** how the site works behind the scenes. Forms, bookings, online payments, speed, security and connections to other software.",
      ] },
      { p: "A web design and development agency covers both under one roof. That is usually the simplest route if you want a single person to call." },
      { h3: "Which one are you shopping for?" },
      { p: "If you need a brochure site with a contact form, a designer who builds on WordPress or a similar platform is enough. You are paying for a good-looking, clear site, not for custom code." },
      { p: "If you need a shop, a booking system, a members area or software that talks to your accounting tool, you need development skills. Searching \"web development agency near me\" or \"website development agency near me\" finds these companies faster than a design search. Judge the best web development company near you by working systems it has built. Ask who writes that code, and whether it is the same person who designed the pages." },
      { p: "The [comparison of custom-coded and WordPress sites](/guides/custom-coded-vs-wordpress-website/) shows how that choice changes speed, upkeep and cost." },
      { p: "Whichever you need, ask the company to say in writing which parts it designs, which parts it builds, and which parts it leaves to you." },
      { h2: "What a local website design agency usually costs in South Africa" },
      { p: "There is no standard price. Two agencies can quote for the same site and land far apart, and both can be honest. What matters is what each quote includes." },
      { p: "Several things move the price up or down:" },
      { ul: [
        "**Number of pages:** a five-page brochure site costs less than a site with dozens of pages and a booking system.",
        "**Custom design or template:** a bespoke layout takes more design hours than a customised template.",
        "**Features:** online payments, bookings, member logins and quote forms all add development time.",
        "**Content:** if the agency writes the copy and sources photos, expect that on the quote. If you supply it, it should come off.",
        "**Who does the work:** a solo freelancer usually carries less overhead than a firm with a studio and a project manager.",
      ] },
      { p: "Ask every supplier for a written quote that separates the once-off build from the monthly costs. Hosting, maintenance and edits are often where quotes quietly differ. The checklist in the next section covers what to ask." },
      { p: "Then compare like with like. A cheap quote that leaves out hosting, email or mobile design is not cheaper. For real South African ranges, see [what a website costs in South Africa](/guides/how-much-does-a-website-cost-in-south-africa/)." },
      { h2: "How to check a web design company before you sign anything" },
      { p: "A good pitch tells you little. A few checks tell you a lot, and most take under an hour." },
      { ul: [
        "**Live examples:** Open their past sites on your phone. Check that they load quickly and that the contact details work. Ask which ones they built themselves.",
        "**References:** Ask for two recent clients you can phone. Ask those clients what happened when something broke after launch.",
        "**Company details:** A registered business should be able to give you a CIPC registration number. A freelancer should at least have a proper invoice and a physical address.",
        "**Written scope:** The quote should list pages, features, revisions and a delivery date. If it does not, you cannot hold anyone to it.",
        "**Ownership:** Confirm in writing that the domain is registered in your name and that you get the site files and logins if you leave.",
        "**Ongoing care:** Ask who handles hosting, updates and backups, and what that costs. Our guide to [what hosting and maintenance include](/guides/whats-included-in-website-hosting-and-maintenance/) gives you a checklist.",
      ] },
      { p: "Watch for pressure to sign today, vague answers about who owns the site, and a refusal to name past clients. Any one of those is reason enough to walk away." },
      { h2: "Choosing with confidence" },
      { p: "You now have what you need to cut a crowded list down to a sensible one. Judge providers by their past work and their written terms, not by their label or their postcode. Be clear about whether your project needs design, development or both. Treat any quote that hides its monthly costs as unfinished." },
      { p: "All Done Sites builds and maintains small business websites for South African owners, and that includes the hosting and upkeep after launch. If you would rather have it handled than manage a shortlist yourself, contact All Done Sites with a few lines about your business and the pages you need." },
    ],
    faqs: [
      {
        q: "Does the best web design agency have to be near me?",
        a: "No. Nearby makes meetings easier and gives some knowledge of your market. Relevant past work, honest references and a clear written scope matter more.",
      },
      {
        q: "What is the difference between a web design studio and a web design firm?",
        a: "Often very little. Both words are used loosely, and either can be a two-person team. Ask who will actually do your work rather than relying on the label.",
      },
      {
        q: "Do I need a web design company or a web development company?",
        a: "Design covers how the site looks and flows. Development covers how it works, such as payments, bookings and speed. Most small businesses need both, and most local companies offer both.",
      },
      {
        q: "Why do web design quotes differ so much?",
        a: "Page count, custom design versus a template, features, who writes the content and who does the work all change the price. Monthly hosting and maintenance are also easy to leave out of a quote.",
      },
      {
        q: "What should I check before signing with a web design company?",
        a: "Open their live sites on your phone and phone two recent clients. Ask a registered company for its CIPC registration number. Get a written scope, and confirmation that the domain will be in your name.",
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
