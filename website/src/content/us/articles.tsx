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
      "AI search optimization near me explained: what local providers do, how it differs from local SEO, what affects the price and when to do it yourself.",
    summary:
      "What AI search optimization means for a local business, how it differs from local SEO, what a provider should do, what affects the price and when to do it yourself.",
    category: "Getting started",
    readMins: 8,
    intro:
      "Searching for AI search optimization near me usually means one thing. You want to know whether a local provider can get your business recommended by tools like ChatGPT, and whether it is worth paying for.",
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-15",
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
      { p: "Get the same brief quoted by two or three providers, then compare the scopes line by line. Before you do, our guide to [how AI search optimization specialists charge and what to check before hiring one](/articles/ai-search-optimisation-services-and-specialists/) is worth a read. If you have no website yet, that comes first." },
      { h2: "Where this leaves you" },
      { p: "Getting named by AI tools rests on ordinary groundwork: accurate listings, clear pages and genuine reviews. A provider can speed that up. If you have one location and a little time each month, you may not need one at all." },
      { p: "Either way, the website is the part everything else points back to, so it helps to know [what local web design agencies offer and what to check before signing](/us/articles/web-design-agencies-near-me/). All Done Sites builds and maintains small business websites, so if yours needs building or fixing before any of this will work, ask us about it. Just send us a short description of your business and the services you offer." },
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
      "Searching \"web design agency near me\" returns a long list and very little to separate one name from the next. This article is for small business owners in the US who need to pick one. It explains what the different kinds of local provider do, which skills your project needs, what moves a quote up or down, and what to check before you commit.",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-15",
    author: {
      name: "Jonathan Avis",
      url: "https://www.linkedin.com/in/jonathan-avis-0503a6201/",
    },
    blocks: [
      { h2: "The short answer: how to find the best web design agency near you" },
      { p: "The best web design agency near you is the one that has built a site like yours, shows you live examples, and agrees a written scope and price before work starts. Distance matters less than that. A good local web design company can sit in your city or three states away." },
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
      { p: "Local does not guarantee better. A designer in your city can still be slow, and one in another state can be excellent. The upside of nearby is easy meetings and some knowledge of your market." },
      { p: "Whichever type you lean toward, the checks further down this page work for all four." },
      { h2: "Web design vs web development: which kind of company near you do you need?" },
      { p: "Most small businesses need both, and most local companies offer both. The labels still matter, because they tell you what a quote does and does not cover." },
      { ul: [
        "**Web design:** how the site looks and how a visitor moves through it. Layout, colors, images, page structure and the wording on each page.",
        "**Web development:** how the site works behind the scenes. Forms, bookings, online payments, speed, security and connections to other software.",
      ] },
      { p: "A web design and development agency covers both under one roof. That is usually the simplest route if you want a single person to call." },
      { h3: "Which one are you shopping for?" },
      { p: "If you need a brochure site with a contact form, a designer who builds on WordPress or a similar platform is enough. You are paying for a good-looking, clear site, not for custom code." },
      { p: "If you need a shop, a booking system, a members area or software that talks to your accounting tool, you need development skills. Searching \"web development agency near me\" or \"website development agency near me\" finds these companies faster than a design search. Judge the best web development company near you by working systems it has built. Ask who writes that code, and whether it is the same person who designed the pages." },
      { p: "The [comparison of custom-coded and WordPress sites](/guides/custom-coded-vs-wordpress-website/) shows how that choice changes speed, upkeep and cost. It was written for South African readers, but the trade-offs are the same in the US." },
      { p: "Whichever you need, ask the company to say in writing which parts it designs, which parts it builds, and which parts it leaves to you." },
      { h2: "What moves a local web design agency's quote up or down" },
      { p: "There is no standard price. Two agencies can quote for the same site and land far apart, and both can be honest. What matters is what each quote includes." },
      { p: "Several things move the price up or down:" },
      { ul: [
        "**Number of pages:** a five-page brochure site costs less than a site with dozens of pages and a booking system.",
        "**Custom design or template:** a custom layout takes more design hours than an adapted template.",
        "**Features:** online payments, bookings, member logins and quote forms all add development time.",
        "**Content:** if the agency writes the copy and sources photos, expect that on the quote. If you supply it, it should come off.",
        "**Who does the work:** a solo freelancer usually carries less overhead than a firm with a studio and a project manager.",
      ] },
      { p: "Ask every supplier for a written quote that separates the one-time build from the monthly costs. Hosting, maintenance and edits are often where quotes quietly differ. The checklist in the next section covers what to ask." },
      { p: "Then compare like with like. A cheap quote that leaves out hosting, email or mobile design is not cheaper. Ask whether sales tax is included too, because the rules differ from state to state." },
      { h2: "How to check a web design company before you sign anything" },
      { p: "A good pitch tells you little. A few checks tell you a lot, and most take under an hour." },
      { ul: [
        "**Live examples:** Open their past sites on your phone. Check that they load quickly and that the contact details work. Ask which ones they built themselves.",
        "**References:** Ask for two recent clients you can call. Ask those clients what happened when something broke after launch.",
        "**Company details:** An LLC or corporation should appear in its state's business registry, usually run by the Secretary of State, and you can look it up online. A freelancer should at least send a proper invoice with a business name and address.",
        "**Written scope:** The quote should list pages, features, revisions and a delivery date. If it does not, you cannot hold anyone to it.",
        "**Ownership:** Confirm in writing that the domain is registered in your name and that you get the site files and logins if you leave.",
        "**Ongoing care:** Ask who handles hosting, updates and backups, and what that costs. Ask how quickly they respond when the site goes down, too.",
      ] },
      { p: "Watch for pressure to sign today, vague answers about who owns the site, and a refusal to name past clients. Any one of those is reason enough to walk away." },
      { h2: "Choosing with confidence" },
      { p: "You now have what you need to cut a crowded list down to a sensible one. Judge providers by their past work and their written terms, not by their label or their ZIP code. Be clear about whether your project needs design, development or both. Treat any quote that hides its monthly costs as unfinished." },
      { p: "All Done Sites works remotely. We build and maintain small business websites, and that includes the hosting and upkeep after launch. If you would rather have it handled than manage a shortlist yourself, contact All Done Sites with a few lines about your business and the pages you need." },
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
        a: "Open their live sites on your phone and call two recent clients. Look the company up in its state's business registry. Get a written scope, and confirmation that the domain will be in your name.",
      },
    ],
  },
  {
    slug: "how-much-does-website-hosting-cost",
    title: "How Much Does Website Hosting Cost?",
    metaTitle: "How Much Does Website Hosting Cost? | All Done Sites",
    description:
      "How much does website hosting cost? See how shared, WordPress, VPS and dedicated plans compare, what cheap hosting skips and which extras to check.",
    summary:
      "What website hosting costs by type, what moves the price for a small business, the trade-offs of low cost plans and the extras charged on top.",
    category: "Pricing",
    readMins: 8,
    intro:
      "Hosting is the monthly or yearly fee that keeps your website online, and what you pay depends on the plan you pick. This article is for small business owners who want to know how hosting prices compare, what pushes them up, and which extras catch people out at checkout.",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    author: {
      name: "Jonathan Avis",
      url: "https://www.linkedin.com/in/jonathan-avis-0503a6201/",
    },
    blocks: [
      { h2: "The short answer: what web hosting costs" },
      { p: "Web hosting costs very little for a small site and a lot for a large one. Shared hosting is the cheapest tier and is enough for many small business websites, billed monthly or as a yearly plan. Prices generally climb as you move to managed WordPress, a VPS or a dedicated server." },
      { p: "That is the honest answer to \"how much does a website host cost\". It depends on the type of hosting, the resources you get and how much of the technical work the host does for you." },
      { h3: "What moves the price" },
      { p: "Four things decide most of the bill:" },
      { ul: [
        "**Hosting type:** shared plans split one server between many sites. A VPS gives you a reserved slice, and a dedicated server gives you the whole machine.",
        "**Traffic and storage:** more visitors and more files need more resources, which costs more.",
        "**Management:** a host that updates, monitors and secures the server for you charges above one that leaves it to you.",
        "**Billing term:** longer commitments usually bring a lower monthly rate, but the renewal price can be higher.",
      ] },
      { p: "Treat any advertised price as a guide, not a quote, and check the renewal rate too (more on that below). The sections below compare each type and show what you are paying for." },
      { h2: "Web hosting cost by type: shared, WordPress, VPS and dedicated servers" },
      { p: "The type of hosting is the biggest thing that moves the price. Each step up gives you more power and more control, and you pay for both." },
      { table: {
        headers: [
          "Hosting type",
          "Relative cost",
          "Best suited to",
        ],
        rows: [
          [
            "Shared",
            "Lowest",
            "Small brochure sites and new businesses",
          ],
          [
            "WordPress (managed)",
            "Low to medium",
            "Sites built on WordPress that want updates handled",
          ],
          [
            "VPS",
            "Medium to high",
            "Busy sites and online shops that have outgrown shared hosting",
          ],
          [
            "Dedicated server",
            "Highest",
            "Very high traffic or strict security needs",
          ],
        ],
      } },
      { h3: "Shared and WordPress hosting" },
      { p: "**Shared hosting:** your site sits on one server with many others and shares its resources. That keeps the price down, but a busy neighbor can slow you." },
      { p: "**WordPress hosting:** this is shared or cloud hosting tuned for WordPress, often with automatic updates and backups. It costs a little more than plain shared hosting. If you are weighing the platform itself, our guide on [custom-coded vs WordPress websites](/guides/custom-coded-vs-wordpress-website/) covers the trade-offs." },
      { h3: "VPS and dedicated servers" },
      { p: "**VPS hosting:** a virtual private server reserves a set share of a machine's memory, storage and processing for your site. It still runs on hardware shared with other customers, but you are far less exposed to busy neighbors than on shared hosting. You get more speed and control. Unmanaged plans are cheaper, but you or a developer must look after the server." },
      { p: "**Dedicated server:** you rent a whole physical machine. Most small business sites never need one." },
      { p: "Managed plans cost more than unmanaged ones because someone else handles updates and security." },
      { h2: "How much should website hosting cost for a small business?" },
      { p: "A small business with a brochure site, a contact form and a few dozen pages rarely needs more than a shared or entry-level managed plan. That is the cheap end of the range. Paying more only makes sense when something specific demands it." },
      { p: "For a small business, these are the questions that decide which tier you need:" },
      { ul: [
        "**Traffic:** a site with a few hundred visitors a month sits comfortably on shared hosting. Steady growth is the point where you start asking about more resources.",
        "**Site type:** an online shop that takes payments needs more speed and security than a simple information site.",
        "**Support:** a plan with real people answering at any hour costs more than one with a ticket queue.",
      ] },
      { p: "Before you buy, ask each supplier three questions. What is the price after the first term ends? What is included in that price, and what is an add-on? Can you move to a bigger plan without migrating the site?" },
      { p: "Set a budget by what the site earns you, not by the lowest listing. A site that brings in inquiries can justify a better plan. One that is only a digital business card cannot." },
      { p: "For the wider picture, our guide to [what a small business website costs](/articles/how-much-does-a-small-business-website-cost/) shows where hosting sits next to design and upkeep." },
      { h2: "Low cost web hosting: what you give up at the cheapest prices" },
      { p: "Low cost web hosting is fine for a small brochure site. It is not free of trade-offs, though. A very low price usually means the provider has packed many sites onto one server and trimmed what it includes." },
      { p: "Here is what tends to go first:" },
      { ul: [
        "**Speed:** crowded servers slow down when a neighboring site gets a traffic spike. Pages load later, and visitors leave.",
        "**Support:** cheap plans often rely on ticket queues or chatbots. A slow answer hurts when your site is down.",
        "**Backups:** often limited or sold as an extra (see the add-ons below).",
        "**Resources:** storage, bandwidth and email accounts may be capped, even where the plan says \"unlimited\".",
        "**Security tools:** malware scanning and firewalls are often left out or sold separately.",
      ] },
      { p: "Low-cost web hosting deals are also the ones most likely to rely on a heavily discounted first term, so check the renewal price." },
      { p: "A cheap plan makes sense if your site is small, rarely changes and does not earn money directly. It makes less sense for a shop, a booking site or anything where an hour offline costs you customers." },
      { p: "Before you buy, ask what the provider includes for backups, how it defines \"unlimited\", and what happens if your traffic grows." },
      { h2: "What a website host charges on top: renewals, SSL, domains and backups" },
      { p: "The plan price is rarely the whole bill. Extras are where a cheap plan quietly becomes an average one. Ask for the full list before you pay." },
      { ul: [
        "**Renewal price:** the first-term rate is often a discount. When the term ends, many plans renew at the standard rate, which can be much higher, so read that figure on the checkout page.",
        "**SSL certificate:** many hosts include a free certificate. Others charge for it, especially for extended validation or wildcard types. Your site needs one either way.",
        "**Domain name:** this is billed separately from hosting, usually yearly. Some hosts give the first year free, then charge the full price at renewal.",
        "**Backups:** basic backups are sometimes bundled. Daily backups with easy restores are often a paid add-on.",
        "**Email:** some plans include mailboxes, and others sell them per user.",
        "**Migration:** moving an existing site in may be free, or it may be a one-off fee.",
        "**Domain privacy:** hiding your contact details from the public registry is free with some providers and an extra with others.",
      ] },
      { p: "Add these up before you compare providers. A plan with a higher headline price can cost less once the extras are included." },
      { p: "Backups deserve extra attention. If your site breaks or gets hacked, a clean copy is the fastest way back. Our guide to [what hosting and maintenance include](/guides/whats-included-in-website-hosting-and-maintenance/) explains who is responsible for what." },
      { h2: "Choosing a plan without overpaying" },
      { p: "Hosting is one of the smaller costs of running a site, but it is easy to get wrong in both directions. Pay too little and you may lose speed, support and backups. Pay too much and you fund power a brochure site never uses." },
      { p: "The safest route is to match the plan to what your site does today. Compare the full bill, including renewals and add-ons, rather than the headline rate. Move up only when traffic or sales give you a reason." },
      { p: "All Done Sites builds and maintains small business websites, hosting included, so if you want someone to pick the right plan and look after it, send us a message through our contact page and tell us what your site does." },
    ],
    faqs: [
      {
        q: "How much does a website host cost?",
        a: "It depends on the type of hosting, the resources you need and how much the host manages for you. Shared hosting is the cheapest tier, and prices generally rise through managed WordPress, VPS and dedicated servers.",
      },
      {
        q: "How much does a website server cost?",
        a: "A dedicated server costs the most because you rent a whole machine. A VPS gives you a reserved slice for less, and most small sites never need either.",
      },
      {
        q: "Is low cost web hosting good enough for a small business?",
        a: "Yes, for a small site that rarely changes and does not earn money directly, such as through payments or bookings. Expect trade-offs in speed, support, backups and security tools.",
      },
      {
        q: "Why does my hosting cost more at renewal?",
        a: "The first term is often a discounted rate. When it ends, many plans renew at the standard price, so check that figure before you buy.",
      },
      {
        q: "What extras should I budget for besides the plan?",
        a: "Look at SSL, your domain name, backups, email, migration and domain privacy. Some hosts include these, and others charge for them separately.",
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
