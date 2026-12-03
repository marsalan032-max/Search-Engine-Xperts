import type { Post } from '../blog/types';
import { newsMeta, publishedOn, type NewsMeta } from './news-meta';

// Bodies of the SEO news stories on /seo-news/<slug>, keyed by slug. Each story becomes a Post and is shown with
// the same article template as the blog (components/article/article-page.tsx). Facts and links are in each story's
// Sources section; quotes are kept short and everything else is in our own words.

type Story = Pick<Post, 'takeaways' | 'toc' | 'faqs' | 'cta'> & { readTime: string; sources: { label: string; href: string }[]; body: React.ReactNode };

const A = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>;

const checklist = '/downloads/ai-search-citation-checklist.xlsx';

const Shot = ({ name, alt, caption }: { name: string; alt: string; caption: string }) => <figure className="post-shot">
  <img src={`/images/news/ai-conversation/${name}.webp`} alt={alt} width={1600} height={1000} loading="lazy" decoding="async" />
  <figcaption>{caption}</figcaption>
</figure>;

const stories: Record<string, Story> = {
  'how-to-be-heard-ai-search-conversation': {
    readTime: '11 min read',
    takeaways: [
      'Google says AI Overviews and AI Mode run on its core ranking and quality systems, so solid SEO is still the starting point.',
      'A mention, a citation and a recommendation are different results. Track each one.',
      'You can check your visibility for free with real customer questions, repeated runs and a spreadsheet.',
      'A page has to be indexed and allowed to show a snippet, and your site has to be included in Search generative AI features in Search Console.',
      'Content with first-hand detail, useful images and video gives people, and Google, a reason to choose you over a general summary.',
      'Your website is only one voice. Social posts, videos, forums and reviews can inform AI responses too.',
    ],
    toc: [
      { id: 'what-it-means', label: 'What being in an answer means' },
      { id: 'measure', label: 'Does AI recommend you?' },
      { id: 'eligibility', label: 'How to get into more answers' },
      { id: 'skip', label: 'What you can skip' },
      { id: 'plan', label: 'Your next 30 days' },
      { id: 'checklist', label: 'Free checklist and tracker' },
      { id: 'conclusion', label: 'Conclusion' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Is AEO or GEO different from SEO?', answer: 'Google says there is no agreed term, and that its generative AI features are built on the same core ranking and quality systems as Search. For Google, treat AI visibility as part of SEO, with extra attention to first-hand content, media and your presence on other platforms.' },
      { question: 'Can I pay to be cited in AI Overviews or AI Mode?', answer: 'This guide covers unpaid results. Nothing in Google’s guidance offers a paid route to being a supporting link, and meeting the requirements does not guarantee that you will appear.' },
      { question: 'Do I need an llms.txt file?', answer: 'Not for Google Search. Google says it does not use llms.txt or other special AI files. You may keep one for other services, and Google says it will neither help nor harm you in Search.' },
      { question: 'Why can’t I see AI query groups in Search Console?', answer: 'Google is rolling the query groups card out gradually, starting with a subset of properties. Impression share only shows as a range for query groups with more than 100 impressions.' },
      { question: 'How long does it take to be cited?', answer: 'There is no published timeline. Pages first need to be crawled and indexed, and results vary by topic and competition. Judge progress over several weeks against a saved baseline.' },
      { question: 'Does a small local business have a chance?', answer: 'Yes, especially on specific questions where local, first-hand detail matters. Keep your Google Business Profile accurate, show real work and answer the questions customers actually ask you.' },
    ],
    sources: [
      { label: 'Google Search Central Blog: How to be heard within the AI search conversation (1 December 2026)', href: 'https://developers.google.com/search/blog/2026/12/the-ai-search-conversation' },
      { label: 'Google Search Central Blog: Deeper insights into Search generative AI and property group performance', href: 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights' },
      { label: 'Google Search Central: Optimizing for generative AI features on Google Search', href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' },
      { label: 'Search Console Help: Search generative AI control', href: 'https://support.google.com/webmasters/answer/16908024' },
      { label: 'Google Search Central: Favorites guide for publishers', href: 'https://developers.google.com/search/docs/appearance/favorites' },
      { label: 'Google Search Help: Search profiles', href: 'https://support.google.com/websearch/answer/16904498' },
      { label: 'OpenAI: Overview of OpenAI crawlers', href: 'https://developers.openai.com/api/docs/bots' },
      { label: 'Bing Webmaster Blog: AI Performance in Bing Webmaster Tools', href: 'https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview' },
      { label: 'Perplexity: Crawlers', href: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers' },
    ],
    cta: {
      eyebrow: 'Free AI visibility review',
      heading: 'Not sure why you are missing from AI answers?',
      text: 'Send us your website. We will check eligibility, review your key pages and show you what to fix first. Free, no commitment.',
      label: 'Get my free audit',
      href: '/#contact',
    },
    body: <>
      <section id="intro" style={{ paddingTop: 0 }}>
        <p className="post-intro">Ask Google a long, detailed question today and you may get an answer before you see a single ordinary result.</p>
        <p>So here is the question I would put to any business owner: <strong>when AI answers your customer, are you in it?</strong></p>
        <p>On 1 December 2026, Google shared <A href="https://developers.google.com/search/blog/2026/12/the-ai-search-conversation">its advice on being heard in AI search</A>. Below, I turn it into plain steps: how to check where you stand, what to fix and how to track it for free.</p>
        <ul className="news-stats">
          <li><b>3x</b><span>longer: the average AI Mode search against a traditional one</span></li>
          <li><b>1 in 5</b><span>AI Mode searches use voice, images or documents</span></li>
          <li><b>2x</b><span>as likely to click through to a Preferred Source</span></li>
        </ul>
        <p className="news-stats-note">Figures reported by Google.</p>
      </section>
      <section id="what-it-means">
        <h2>What Does It Mean to Be “in” an AI Answer?</h2>
        <p>It can mean three different things. They are easy to mix up.</p>
        <ul className="post-list">
          <li><b>Mention:</b> your brand is named.</li>
          <li><b>Citation:</b> one of your pages is linked as a source.</li>
          <li><b>Recommendation:</b> you are suggested as a good choice.</li>
        </ul>
        <p>Your guide can be cited while a competitor gets recommended. That is why a single “yes, we appeared” tells you very little.</p>
        <Shot name="mention-citation" alt="The difference between a mention, a citation and a recommendation in an AI answer, using a made-up bakery" caption="Mention, citation and recommendation are three separate wins. The bakery is made up." />
        <p><strong>Is this still SEO?</strong> Yes. You will hear AEO, GEO and AI SEO. Google says its AI features rest on its core ranking and quality systems, so the basics still count. Our <A href="/learn-seo/ai-seo">AI SEO guide</A> covers them.</p>
      </section>

      <section id="measure">
        <h2>How Do You Know if AI Recommends Your Brand?</h2>
        <p>You do not need a paid tool to start. A spreadsheet and an hour will do.</p>
        <Shot name="visibility-check" alt="Five-step free AI visibility check with the mention rate formula" caption="A free check you can repeat every month." />
        <h3>Step 1: Write down real customer questions</h3>
        <p>Pick 10 to 15 from sales calls, emails and reviews. For a heating company:</p>
        <ul className="post-list">
          <li>“Why does my boiler keep losing pressure?”</li>
          <li>“Who services boilers near me at weekends?”</li>
          <li>“Is it worth repairing a 12-year-old boiler?”</li>
        </ul>
        <p>Leave your brand name out. You want to see whether it comes up on its own.</p>
        <h3>Step 2: Ask the same way every time</h3>
        <p>Use a fresh chat, switch personalisation off where you can, and note the date, tool and location. Ask each question three times, because answers change.</p>
        <h3>Step 3: Work out your mention rate</h3>
        <p>Ten questions asked three times gives 30 answers. If you are named in six of them:</p>
        <p className="news-formula">6 ÷ 30 × 100 = <b>20% mention rate</b></p>
        <p>This describes your test only. It is not your share of everything customers ask. Keep the questions the same so next month compares fairly.</p>
        <h3>Step 4: See who appears instead</h3>
        <p>Note the competitors named and the pages cited. A directory, a comparison or a forum thread that keeps showing up is a lead worth following.</p>
        <h3>Step 5: Check the reports you already have</h3>
        <div className="post-table"><table>
          <thead><tr><th>Where</th><th>What it tells you</th></tr></thead>
          <tbody>
            <tr><th>Search Console: Generative AI performance</th><td>Impressions, clicks and CTR from AI Overviews and AI Mode</td></tr>
            <tr><th>Search Console: Insights</th><td>Query groups and impression share, rolling out gradually</td></tr>
            <tr><th>Bing Webmaster Tools: AI Performance</th><td>How often your pages are cited in Copilot and Bing’s AI summaries</td></tr>
            <tr><th>Google Analytics 4: Traffic acquisition</th><td>Visits and enquiries from sources such as chatgpt.com</td></tr>
          </tbody>
        </table></div>
        <p>Impression share appears as a range, such as 0–20%, for query groups with more than 100 impressions. And if you compare November data, note Google’s <A href="/seo-news/search-console-generative-ai-report-bug">impression error for 9 to 11 November</A>. Our story on <A href="/seo-news/search-console-ai-overviews-clicks-data">the new AI click data</A> explains more.</p>
      </section>

      <aside className="news-nudge">
        <p><b>Want us to run this check for you?</b> We will show you where you appear and what is holding you back.</p>
        <a href="/#contact">Get a free review →</a>
      </aside>

      <section id="eligibility">
        <h2>How Do You Get Into More AI Answers?</h2>
        <p>I would work through these six jobs in order. The first one is dull, and it is the one that can block everything else.</p>
        <h3>1. Can Google actually use your page?</h3>
        <p>Great content cannot be cited if Google is not allowed to use it. Check these four things before you rewrite a single page.</p>
        <div className="post-table"><table>
          <thead><tr><th>Check</th><th>Where to look</th><th>What good looks like</th></tr></thead>
          <tbody>
            <tr><th>Indexed</th><td>Search Console, URL Inspection</td><td>“URL is on Google”</td></tr>
            <tr><th>Snippet allowed</th><td>Robots meta tag and HTTP headers</td><td>No <code>nosnippet</code> or <code>max-snippet:0</code></td></tr>
            <tr><th>AI features included</th><td>Search Console, Settings, Search generative AI</td><td>Your site is set to be included (the default)</td></tr>
            <tr><th>Crawlable</th><td><code>robots.txt</code>, firewall and CDN rules</td><td>Googlebot can fetch the page and its key files</td></tr>
          </tbody>
        </table></div>
        <p><strong>Example:</strong> a clinic adds <code>nosnippet</code> to its service pages to stop text being copied. Those pages can no longer be supporting links in AI Overviews or AI Mode. Removing the tag makes them eligible again once Google recrawls them.</p>
        <p><strong>What about ChatGPT and Perplexity?</strong></p>
        <p>They use their own crawlers. OpenAI says sites that block <code>OAI-SearchBot</code> will not be shown in ChatGPT search answers, although they can still appear as navigational links. That bot is separate from <code>GPTBot</code>, which relates to model training. Perplexity recommends allowing <code>PerplexityBot</code> if you want to appear in its results.</p>
        <p>A security tool can block these bots even when <code>robots.txt</code> allows them, so ask your developer to check both.</p>
      </section>

      <section id="content">
        <h3>2. Do you offer something nobody can copy?</h3>
        <p>Google asks for non-commodity content: material that shows real expertise, first-hand experience or both. A simple test helps. If a competitor could publish your page by changing the logo, it needs more of you.</p>
        <Shot name="generic-vs-firsthand" alt="Comparison of generic page topics with first-hand versions for a shoe shop, a restaurant, a heating company and a software firm" caption="Illustrative examples: the same subject, with and without first-hand detail." />
        <div className="post-table"><table>
          <thead><tr><th>Business</th><th>Easy to ignore</th><th>Worth citing</th></tr></thead>
          <tbody>
            <tr><th>Shoe shop</th><td>10 things to consider when buying running shoes</td><td>How five trail shoes gripped on concrete, dirt and sticky clay, with photos</td></tr>
            <tr><th>Restaurant</th><td>Why outdoor dining is great</td><td>A short video of your patio at lunch and after dark, with seating and heating details</td></tr>
            <tr><th>Heating engineer</th><td>What is a boiler?</td><td>Why pressure drops, what a homeowner can safely check, and when to call someone</td></tr>
            <tr><th>Software firm</th><td>Benefits of invoicing software</td><td>A step-by-step import from a spreadsheet, including the errors people hit</td></tr>
          </tbody>
        </table></div>
        <p><strong>Here is how I would build the page:</strong></p>
        <ol className="post-steps">
          <li><span>1</span>Pick one real question from sales calls, emails or reviews.</li>
          <li><span>2</span>Answer it plainly in the first two or three sentences.</li>
          <li><span>3</span>Add proof: your photos, measurements, prices, process or a customer case you have permission to share.</li>
          <li><span>4</span>Cover the next questions: cost, time, risks, alternatives and who it is not for.</li>
          <li><span>5</span>Show who wrote it, why they know, and when it was last checked.</li>
          <li><span>6</span>End with one clear next step, such as booking, calling or comparing.</li>
        </ol>
        <div className="news-versus">
          <div><p className="tag">Before</p><p>“We offer high-quality boiler repairs for all your needs.”</p></div>
          <div className="good"><p className="tag">After</p><p>“If your boiler pressure keeps dropping, the usual causes are a leak, a recently bled radiator or a faulty valve. Check the gauge when the system is cold. If it falls again after topping up, book an engineer.”</p></div>
        </div>
        <p>The second version answers something. It also earns the booking. For page layout, headings and on-page details, see <A href="/blog/how-to-optimize-blog-page-for-ai-and-seo">how to optimise a blog page for AI and SEO</A>.</p>
      </section>

      <section id="multimodal">
        <h3>3. Can people find you with a photo?</h3>
        <p>Not every search is typed. Google says one in five AI Mode searches worldwide use voice, images or documents.</p>
        <p>Picture a cyclist with a broken part. They point Google Lens at it and ask, “What is this and how do I fix it?” A page with clear photos of the part, written repair steps and a short video has more to match than a page with text alone.</p>
        <Shot name="photo-search" alt="Flow from a photo of a broken bicycle part and a question, to a page with photos, steps and video that can answer it" caption="A photo search needs a page that shows the thing as well as describing it." />
        <ul className="post-list">
          <li>Use your own sharp photos, from the angles a customer would see.</li>
          <li>Name files in plain words: <code>cracked-derailleur-hanger.jpg</code>, not <code>IMG_4821.jpg</code>.</li>
          <li>Write alt text that describes what is in the picture.</li>
          <li>Put each image next to the text that explains it.</li>
          <li>Keep product feeds and your Google Business Profile complete and current.</li>
        </ul>
        <p>Search Console’s multimodal reporting can show which pages are already benefiting.</p>
      </section>

      <section id="platforms">
        <h3>4. Are you visible beyond your website?</h3>
        <p>People want to hear from people. Google brings social and video content into Search, including AI responses, so your own posts can speak for you.</p>
        <p>You do not need to be everywhere. Pick the one or two places your buyers use and share what you know there.</p>
        <ul className="post-list">
          <li><b>A dentist:</b> a 40-second clip showing what happens at a first check-up.</li>
          <li><b>An online store:</b> a side-by-side video of two products customers often compare.</li>
          <li><b>A consultant:</b> a short post on one mistake seen in client work, without naming the client.</li>
        </ul>
        <p>You can now link TikTok, Instagram, X and YouTube accounts to Search Console as <A href="https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content">platform properties</A>, and see how that content appears in generative AI features. A combined view across your web and platform properties is also rolling out gradually.</p>
      </section>

      <section id="discussions">
        <h3>5. Do you join the discussion openly?</h3>
        <p>Forums, blog comments and reviews can inform AI responses when they are relevant and helpful. Google says it is fine to take part in discussions about your products and field. How you do it matters.</p>
        <div className="post-table"><table>
          <thead><tr><th>Do</th><th>Do not</th></tr></thead>
          <tbody>
            <tr><td>Say who you work for</td><td>Pose as a happy customer</td></tr>
            <tr><td>Answer the question fully, then link if it helps</td><td>Drop the same link in every thread</td></tr>
            <tr><td>Reply to criticism with facts and a fix</td><td>Pay people for undisclosed praise</td></tr>
            <tr><td>Follow each community’s rules</td><td>Post at scale with throwaway accounts</td></tr>
          </tbody>
        </table></div>
        <p><strong>A reply that works:</strong> “I work at a bike shop, so factor that in. That noise is often a bent hanger. Look from behind: the two small wheels should line up under the gear. If they lean, do not force the shifting.”</p>
        <p>If your own site hosts comments or a forum, moderate it. Google has <A href="https://developers.google.com/search/docs/monitor-debug/prevent-abuse">guidance on preventing user-generated spam</A>.</p>
      </section>

      <section id="loyalty">
        <h3>6. Can readers choose to see you again?</h3>
        <p>Being mentioned once is useful. Being chosen again is better. <A href="/seo-news/google-favorites-preferred-sources-follow">Google Favorites</A> lets readers say they want more from you. For those readers, your pages are more likely to appear as supporting links in AI Overviews and AI Mode, marked with a badge. It is not a boost for everyone else.</p>
        <p>Google says use of Preferred Sources, now part of Favorites, grew more than seven times this year, and people are twice as likely to click through to those sites. Your results may differ.</p>
        <p>Adding the button takes two lines. Put the script in your page head and the container where the button should appear:</p>
        <pre><code>{`<script async src="https://news.google.com/swg/js/v1/publisher.js"></script>
<div google-add-preferred-source-btn></div>`}</code></pre>
        <p>Only domain and subdomain sites that appear in Google’s tool are eligible, not subfolders. Check the <A href="https://developers.google.com/search/docs/appearance/favorites">Favorites guide</A> first.</p>
        <p>Eligible creators and brands can also claim a <A href="https://support.google.com/websearch/answer/16904498">Search profile</A>, which gathers websites, posts and videos in one place. It needs at least 10,000 followers or subscribers on YouTube, Instagram, X or TikTok. If you run an app, Google has also announced a Connected Apps Platform for bringing apps into the conversation.</p>
      </section>

      <section id="skip">
        <h2>What Can You Skip?</h2>
        <p>Save your time and budget. Google’s <A href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">AI optimization guide</A> says you do not need to:</p>
        <ul className="post-list">
          <li>create llms.txt or other special AI files for Google Search;</li>
          <li>chop content into tiny chunks;</li>
          <li>rewrite pages in a special style for AI;</li>
          <li>build a page for every wording of a question;</li>
          <li>chase inauthentic mentions;</li>
          <li>add special structured data to unlock AI features.</li>
        </ul>
        <p>Structured data still helps with rich results, so keep what is accurate. Mass-producing near-identical pages can break Google’s spam policies.</p>
      </section>

      <section id="plan">
        <h2>What Should You Do in the Next 30 Days?</h2>
        <Shot name="thirty-day-plan" alt="Four-week plan: fix access and save a baseline, improve five pages, show up on other platforms, then add loyalty features and review" caption="A suggested order of work. It is our recommendation, not a Google requirement." />
        <div className="post-table"><table>
          <thead><tr><th>When</th><th>Do this</th><th>Finish with</th></tr></thead>
          <tbody>
            <tr><th>Days 1–7</th><td>Run the four eligibility checks and export current AI data</td><td>A fix list and a baseline</td></tr>
            <tr><th>Days 8–14</th><td>Upgrade five pages tied to revenue</td><td>Direct answers, proof, images and next steps</td></tr>
            <tr><th>Days 15–21</th><td>Link platform accounts, publish and answer questions</td><td>A first presence beyond your site</td></tr>
            <tr><th>Days 22–30</th><td>Add the Favorite button if eligible and compare results</td><td>Next month’s priorities</td></tr>
          </tbody>
        </table></div>
        <p>Measure more than impressions. Track calls, forms, orders and bookings from the pages you improve. Visibility is nice. Customers pay the bills.</p>
      </section>

      <section id="checklist">
        <h2>Free Checklist and Prompt Tracker</h2>
        <p>The workbook turns this guide into work you can assign. It includes:</p>
        <ul className="post-list">
          <li>30 tasks with priority, owner, status and where each rule comes from;</li>
          <li>a dashboard that tracks progress by area;</li>
          <li>a query gap tracker for your Search Console data;</li>
          <li>a prompt tracker that works out your mention and citation rates;</li>
          <li>a page scorecard and the 30-day plan.</li>
        </ul>
        <div className="post-callout">
          <p className="t">AI Search Citation Checklist (.xlsx)</p>
          <p><a href={checklist} download>Download the free checklist</a>. It cannot guarantee citations, but it will show you what is missing.</p>
        </div>
        <p>Short on time? Our <A href="/ai-seo-services">AI SEO services</A> cover the audit, the fixes and the reporting, or you can <A href="/#contact">ask for a free review</A>.</p>
      </section>

      <section id="conclusion">
        <h2>Conclusion</h2>
        <p>Do not try to do all of it this week.</p>
        <p>I would start with two things: confirm Google can use your key pages, then ask your ten customer questions and write down what you see. That gives you a baseline and a short list of gaps.</p>
        <p>Fix one gap at a time. No step here guarantees a mention, but each one gives people a better reason to choose you.</p>
        <p><strong>More resources:</strong></p>
        <ul className="post-list">
          <li><A href="/blog/how-to-optimize-blog-page-for-ai-and-seo">How to optimise a blog page for AI and SEO</A></li>
          <li><A href="/seo-news/google-favorites-preferred-sources-follow">What Google Favorites changes for publishers</A></li>
          <li><A href="/ai-seo-services">Our AI SEO services</A></li>
        </ul>
      </section>
    </>,
  },

  'search-console-ai-overviews-clicks-data': {
    readTime: '6 min read',
    takeaways: [
      'On 1 December 2026, Google began showing clicks and click-through rate for AI Overviews and AI Mode in Search Console, alongside impressions.',
      'Query groups and an AI impression share metric are coming over the next few weeks, and a combined web, social and video dashboard is rolling out gradually.',
      'Google says half of sites with daily AI feature impressions see a higher click-through rate there than in Search overall, which also means half do not.',
      'A UK competition rule requires Google to provide AI click and engagement metrics by 3 December 2026.',
    ],
    toc: [
      { id: 'what-google-added', label: 'What Google added' },
      { id: 'query-groups', label: 'Query groups and impression share' },
      { id: 'cross-property', label: 'The cross-property dashboard' },
      { id: 'why-now', label: 'The UK deadline' },
      { id: 'seo-impact', label: 'What it changes for SEO' },
      { id: 'what-to-do', label: 'What to do this week' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Does Search Console show clicks from AI Overviews now?', answer: 'Yes. Google said on 1 December 2026 that sites globally can see clicks and click-through rate from AI Overviews and AI Mode, alongside impressions. If your report does not show them yet, check again over the coming days.' },
      { question: 'Can I see the queries behind my AI clicks?', answer: 'Google has announced query groups for Search AI features, rolling out over the coming weeks. It has not announced a report listing every individual query.' },
      { question: 'Is the AI click data only for UK sites?', answer: 'No. A UK rule sets a 3 December 2026 deadline, but Google says clicks and click-through rate are available to sites globally.' },
    ],
    sources: [
      { label: 'Google: Build your audience and measure performance with new Search updates (1 December 2026)', href: 'https://blog.google/products-and-platforms/products/search/discovery-updates-insights/' },
      { label: 'Google Search Central Blog: How to be heard within the AI search conversation', href: 'https://developers.google.com/search/blog/2026/12/the-ai-search-conversation' },
      { label: 'Search Console Help: Property groups', href: 'https://support.google.com/webmasters/answer/18965102' },
      { label: 'Competition and Markets Authority: Publisher conduct requirement (PDF)', href: 'https://assets.publishing.service.gov.uk/media/6a7195d7aec8358a34958bfa/Publisher_CR_4_Aug_2026.pdf' },
      { label: 'Search Engine Roundtable: Generative AI click, query and impression share data', href: 'https://www.seroundtable.com/google-search-console-generative-ai-data-42650.html' },
    ],
    body: <>
      <section id="what-google-added">
        <h2>What Google added</h2>
        <p>Google has started showing click data for AI Overviews and AI Mode in Search Console. Announced on 1 December 2026, the change adds clicks and average click-through rate (CTR) to the Generative AI performance report, next to the impressions it already showed. Google says sites globally can see the new metrics from that day.</p>
        <p>This closes the biggest gap in the report. Since it <A href="https://support.google.com/webmasters/answer/16984139">expanded to all websites</A> at the end of August, you could see how often your pages appeared in Google’s AI features, but not whether anyone clicked through.</p>
        <p>If you do not see the columns yet, give it a few days. When we checked, the English help page for the report still described impressions only, so documentation and individual accounts may be catching up.</p>
      </section>
      <section id="query-groups">
        <h2>Query groups and AI impression share are next</h2>
        <p>Two further additions are on the way. Google says query groups for Search AI features will roll out over the coming weeks, giving you a view of the themes your pages appear for. It will also show AI impression share, meaning how often your site shows up in AI features for those query groups.</p>
        <p>Search Engine Roundtable reports that impression share appears as one of five ranges, from 0 to 20% up to 80 to 100%, and only for query groups with more than 100 impressions. We could not confirm those two details in the Google pages we reviewed, so check them against your own report when it arrives.</p>
        <p>Query groups are not the same as a full query export. Nothing Google announced suggests you will get a list of every prompt that led to your site, so plan your reporting around topics.</p>
      </section>
      <section id="cross-property">
        <h2>A combined dashboard for web, social and video</h2>
        <p>Google is also rolling out a cross-property view in Search Console. It brings together how your website and your social and video channels perform in Search, including a view for generative AI features. The rollout is gradual, so some accounts will get it later than others.</p>
        <p>According to Google’s help page, Search Console creates property groups automatically using patterns and name matching. The default date range is 28 days. Properties that lose verification drop out of the combined charts until you verify them again, so confirm that each channel you care about is connected and verified.</p>
      </section>
      <section id="why-now">
        <h2>Why the timing matters: a UK deadline</h2>
        <p>The release lands two days before a regulatory date. The UK Competition and Markets Authority’s publisher conduct requirement gives Google until 3 December 2026 to comply, including transparency metrics for search AI features such as impressions, clicks and CTR. The requirement describes those figures as aggregated across features such as AI Overviews and AI Mode.</p>
        <p>Google has a further three months to build a page-level control under the same rule. Although the requirement is a UK measure, Google is making the new Search Console metrics available globally.</p>
      </section>
      <section id="seo-impact">
        <h2>What the data changes for SEO</h2>
        <p>Until now, most teams judged AI visibility by impressions, third-party prompt tracking and referral analytics. Clicks let you test a more useful question: which pages earn a visit after Google has already summarised an answer?</p>
        <p>Google shared two early figures. Among sites with daily impressions in Search AI features, 50% see a higher CTR from those features than from Search overall. Nearly a third of clicks from AI features also go to a site the searcher had not visited from Search in the past year.</p>
        <p>Read both with care. The first figure means the other half of those sites do not see a higher rate, and Google did not say how large the gap is in either direction. The announcement also gives no figure for how total clicks compare with a results page without AI features, so it does not settle the debate about AI answers and lost traffic.</p>
        <h3>For publishers and content sites</h3>
        <p>Compare informational pages with high AI impressions but few clicks against pages that win clicks. Look at what the second group offers that a summary cannot, such as original data, hands-on testing, tools or detailed examples. Google’s companion post makes the same point about content that is not generic.</p>
        <h3>For online stores and local businesses</h3>
        <p>Split product, category and location pages before drawing conclusions. A site-wide CTR can hide a strong result on one template and a weak one on another. December demand also swings sharply for retailers, so a short window may reflect the season more than your content.</p>
      </section>
      <section id="what-to-do">
        <h2>What to do this week</h2>
        <p>These steps are our recommendations, not Google requirements.</p>
        <ul className="post-list">
          <li><b>Export a baseline.</b> Save the first available AI clicks, impressions and CTR by page, and note the date range.</li>
          <li><b>Mark known data problems.</b> Exclude 9 to 11 November from impression comparisons because of the <A href="/seo-news/search-console-generative-ai-report-bug">logging error Google confirmed</A>.</li>
          <li><b>Group pages by type.</b> Compare guides, products, categories and service pages separately.</li>
          <li><b>Find the gaps.</b> List pages with plenty of AI impressions and unusually low CTR, then check whether the title, opening answer and page offer give a reason to visit.</li>
          <li><b>Connect clicks to outcomes.</b> Use your analytics to check what visitors do after landing on those pages. Do not assume Search Console clicks and analytics sessions will match.</li>
          <li><b>Hold big conclusions.</b> Wait for several full weeks of data, especially with a <A href="/seo-news/google-preannounces-december-2026-core-update">December core update</A> pre-announced.</li>
        </ul>
        <p>Google says its generative AI features are built on its core ranking and quality systems, so normal SEO work still applies. Our <A href="/learn-seo/ai-seo">AI SEO guide</A> covers the foundations, and this walkthrough shows <A href="/blog/how-to-optimize-blog-page-for-ai-and-seo">how to optimise a blog page for AI and SEO</A>.</p>
        <p>Our takeaway: this is the first chance to judge Google’s AI features by visits as well as visibility. Use the first month to build a clean record, then decide which pages deserve rework.</p>
      </section>
    </>,
  },

  'google-favorites-preferred-sources-follow': {
    readTime: '5 min read',
    takeaways: [
      'On 1 December 2026, Google combined Preferred Sources in Search and Follow in Discover into one feature called Favorites.',
      'A Favorite applies across Top Stories, AI features in Search and Discover, and existing Follows and Preferred Sources move over automatically.',
      'Search profiles are now rolling out worldwide for eligible creators and publishers, with insights to follow.',
      'Google reports that Preferred Sources usage grew more than 7x this year and that people are twice as likely to click through to them.',
    ],
    toc: [
      { id: 'what-changed', label: 'What changed' },
      { id: 'publisher-view', label: 'What site owners get' },
      { id: 'search-profiles', label: 'Search profiles go global' },
      { id: 'seo-impact', label: 'What it means for SEO' },
      { id: 'what-to-do', label: 'What to do now' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'What happens to my existing Preferred Sources and Follows?', answer: 'Google says the choices people already made through Follow or Preferred Sources automatically become Favorites.' },
      { question: 'Who can claim a Google Search profile?', answer: 'Google’s help page requires at least 10,000 followers or subscribers on YouTube, Instagram, X or TikTok, and the person must be 18 or older.' },
      { question: 'Does creating a Search profile improve rankings?', answer: 'No. Google’s help page says creating a profile does not affect ranking. Separately, people who favourite your profile may see more of the content linked to it.' },
    ],
    sources: [
      { label: 'Google: Build your audience and measure performance with new Search updates (1 December 2026)', href: 'https://blog.google/products-and-platforms/products/search/discovery-updates-insights/' },
      { label: 'Google Search Central Blog: How to be heard within the AI search conversation', href: 'https://developers.google.com/search/blog/2026/12/the-ai-search-conversation' },
      { label: 'Google Search Help: Create a new Search profile', href: 'https://support.google.com/websearch/answer/16904498' },
      { label: 'Google Search Central: Latest documentation updates', href: 'https://developers.google.com/search/updates' },
      { label: 'Search Engine Roundtable: Google Favorites combines Preferred Sources and Follow', href: 'https://www.seroundtable.com/google-favorites-combines-preferred-sources-and-follow-42647.html' },
    ],
    body: <>
      <section id="what-changed">
        <h2>What changed</h2>
        <p>Google has merged two audience features into one. Announced on 1 December 2026, Favorites combines Preferred Sources in Search with Follow in Discover, so a reader only has to choose a site once.</p>
        <p>Google says that choice applies across Top Stories, AI features in Search and Discover. People who had already followed a source or picked it as a Preferred Source do not need to repeat the step, because those selections become Favorites automatically.</p>
        <p>The change follows a few related moves this year. Google extended Preferred Sources to AI Mode and AI Overviews in May, added a custom Preferred Sources button for websites in August, and removed its guidance on the Discover Follow feature on 19 November.</p>
      </section>
      <section id="publisher-view">
        <h2>What site owners get</h2>
        <p>Google’s Search Central post says websites can offer a Favorite button so visitors can signal they want to see more of that site’s content. Google’s search documentation covers how to add it.</p>
        <p>According to Google, content from a favourited site is more likely to appear as a supporting link in AI Mode and AI Overviews for that user, and the link can carry a Favorite badge. This is a personal effect. It applies to people who made the choice and is not a general ranking boost for everyone else.</p>
        <p>Google also shared usage figures. Preferred Sources use has grown more than seven times this year, and people are twice as likely to click through to a source they have chosen. The announcement does not break these numbers down by country, site size or topic, so do not expect the same lift on every site.</p>
      </section>
      <section id="search-profiles">
        <h2>Search profiles roll out worldwide</h2>
        <p>The same announcement expands Search profiles, which were previously limited to the United States, Canada, India and Brazil. Eligible creators and publishers around the world can now claim theirs.</p>
        <p>Eligibility is not open to everyone. Google’s help page asks for at least 10,000 followers or subscribers on one of YouTube, Instagram, X or TikTok, and applicants must be 18 or older. An eligible brand can have up to 10 profiles.</p>
        <p>The help page is clear that creating a profile does not affect ranking. Google does say that people who favourite a profile may see more of the content linked to it across Search. Insights inside Search profiles are described as coming soon, with no exact date.</p>
      </section>
      <section id="seo-impact">
        <h2>What it means for SEO</h2>
        <p>Favorites gives loyal readers a direct way to influence what they see. That makes returning audiences more valuable, because a visitor who trusts your site can now carry that preference into AI answers as well as news results and Discover.</p>
        <h3>Publishers and creators</h3>
        <p>Sites that rely on Top Stories or Discover have the most to gain. One clear request to readers now covers several surfaces, which is simpler than asking them to follow you in one place and prefer you in another.</p>
        <h3>Businesses with smaller audiences</h3>
        <p>A local company or online store may not qualify for a Search profile, but its website can still matter to repeat customers. The practical goal is the same: publish something people want to return for, such as buying guides, price explanations or local advice.</p>
        <h3>Measurement</h3>
        <p>The announcement did not describe a report showing how many people have favourited your website. Google has launched <A href="/seo-news/search-console-ai-overviews-clicks-data">AI click data in Search Console</A> on the same day, but that data does not isolate visits caused by Favorites, based on what Google has published so far.</p>
      </section>
      <section id="what-to-do">
        <h2>What to do now</h2>
        <p>These are our recommendations rather than requirements from Google.</p>
        <ul className="post-list">
          <li><b>Audit your buttons.</b> Find any “Follow us on Google” or “Preferred source” prompts on your site and check them against Google’s current documentation before changing code.</li>
          <li><b>Test on mobile.</b> Confirm that the button or link works for a signed-in user and leads to the correct domain.</li>
          <li><b>Ask at the right moment.</b> Place the request after a useful article or tool result, not in a pop-up that blocks the page.</li>
          <li><b>Claim your profile if eligible.</b> Check the follower threshold, then make sure the name, images and linked accounts match your brand.</li>
          <li><b>Keep it honest.</b> Google’s guidance warns against undisclosed paid praise, and platform rules still apply to anything you publish or promote.</li>
          <li><b>Record a baseline.</b> Note current Discover traffic and branded search clicks so you can spot changes later.</li>
        </ul>
        <p>If you are building content that earns repeat visits, our guide to <A href="/blog/how-to-optimize-blog-page-for-ai-and-seo">optimising a blog page for AI and SEO</A> is a good starting point, and the <A href="/learn-seo/ai-seo">AI SEO guide</A> covers how to earn citations in AI answers.</p>
        <p>Our takeaway: Favorites rewards the audience you have already earned. Add the prompt, but spend most of the effort on giving readers a reason to press it.</p>
      </section>
    </>,
  },

  'google-404-errors-sitemap-guidance-update': {
    readTime: '5 min read',
    takeaways: [
      'Google expanded its documentation on 404 errors and sitemaps on 27 November 2026.',
      'Real 404 and 410 responses are expected, do not trigger a manual action and do not harm a site’s overall indexing or ranking.',
      'Google treats 404 and 410 the same for indexing, although a 410 generally leads to less frequent crawling.',
      'Nested sitemap index files are not supported, and HTML sitemaps cannot be submitted in Search Console.',
    ],
    toc: [
      { id: 'what-changed', label: 'What changed' },
      { id: 'ignore-or-fix', label: 'When to ignore or fix a 404' },
      { id: 'crawl-budget', label: '404, 410 and crawl budget' },
      { id: 'sitemaps', label: 'Sitemap clarifications' },
      { id: 'seo-impact', label: 'What it means for your site' },
      { id: 'what-to-do', label: 'A practical checklist' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Do 404 errors hurt Google rankings?', answer: 'Google says a 404 or 410 for a page that no longer exists, or never existed, is expected. It does not trigger a manual action or harm the site’s overall indexing or ranking. A page removed by mistake is still a problem for that page.' },
      { question: 'Should I use a 410 instead of a 404?', answer: 'Either is valid. Google treats them the same for indexing. A 410 generally leads to less frequent crawling.' },
      { question: 'Should I block 404 URLs in robots.txt?', answer: 'No. Google needs to crawl a removed URL to see its 404 or 410 status, and blocking it prevents that.' },
    ],
    sources: [
      { label: 'Google: Troubleshoot crawling errors', href: 'https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors' },
      { label: 'Google: Build and submit a sitemap', href: 'https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap' },
      { label: 'Google: Manage your sitemaps with a sitemap index file', href: 'https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps' },
      { label: 'Google Search Central: Latest documentation updates', href: 'https://developers.google.com/search/updates' },
      { label: 'Search Engine Roundtable: Google on when to fix 404 errors', href: 'https://www.seroundtable.com/google-404-and-sitemaps-docs-42634.html' },
    ],
    body: <>
      <section id="what-changed">
        <h2>What changed</h2>
        <p>Google updated its crawling and sitemap documentation on 27 November 2026, with much fuller advice on when a 404 error needs attention. The headline message is reassuring: many 404s in Search Console require no action at all.</p>
        <p>The documentation changelog describes expanded 404 guidance covering when to ignore errors, how they affect crawl budget, how to handle sitemaps and which mistakes to avoid. A second entry says Google moved still-relevant advice from 2005 blog posts into its sitemap documentation.</p>
        <p>This is a documentation update, not an announced change to how Google ranks pages.</p>
      </section>
      <section id="ignore-or-fix">
        <h2>When to ignore a 404 and when to fix it</h2>
        <p>Google says returning a 404 or 410 for a page that no longer exists, or never existed, is expected. It will not trigger a manual action or harm your site’s overall indexing or ranking. Once you know a page was not removed or moved by mistake, any further action is a user experience and business decision.</p>
        <div className="post-table"><table style={{ minWidth: 0 }}>
          <thead><tr><th>Situation</th><th>Suggested action</th></tr></thead>
          <tbody>
            <tr><td>Page removed by mistake</td><td>Restore it.</td></tr>
            <tr><td>Page moved to a new URL</td><td>Add a 301 redirect to the new address.</td></tr>
            <tr><td>Removed page with an equivalent replacement</td><td>Redirect to that replacement.</td></tr>
            <tr><td>Common misspelling of a live URL that gets real traffic</td><td>Redirect it to the correct page.</td></tr>
            <tr><td>Removed page with no replacement</td><td>Keep returning 404 or 410.</td></tr>
            <tr><td>Unknown URL that never existed</td><td>Generally ignore it.</td></tr>
          </tbody>
        </table></div>
        <p>Old URLs that still receive visits from external links sit in a grey area. Google leaves that call to you, so weigh the traffic and whether you have a page that truly answers the visitor’s need.</p>
        <h3>Avoid creating soft 404s</h3>
        <p>Redirecting every removed page to the home page may look tidy, but Google treats this, along with placeholder content, as a soft 404. A soft 404 is a page that reads like an error while returning a success response. You can find these in the Page indexing report and test a suspect URL with URL Inspection.</p>
        <p>A custom error page is still worthwhile because it helps visitors find their way. It should keep the 404 status code.</p>
      </section>
      <section id="crawl-budget">
        <h2>404, 410 and crawl budget</h2>
        <p>Google says 404 and 410 responses do not lower your site’s crawl capacity, and known 404 URLs do not meaningfully consume crawl budget. Server errors and 429 responses are different, because they can reduce how much Google crawls.</p>
        <p>For indexing, Google treats 404 and 410 the same. The difference is crawl frequency, as a 410 generally leads to fewer return visits. Google may still check a removed URL occasionally.</p>
        <p>Do not block removed URLs in robots.txt to hide the errors. Googlebot has to crawl a URL to see that it is gone, and a block stops it from reading the status code.</p>
      </section>
      <section id="sitemaps">
        <h2>Sitemap clarifications</h2>
        <ul className="post-list">
          <li>A single sitemap is limited to 50,000 URLs or 50MB uncompressed. Compression with gzip is optional.</li>
          <li>A sitemap index file cannot point to another sitemap index file.</li>
          <li>An HTML sitemap can help people and crawlers, but it cannot be submitted in Search Console.</li>
          <li>Google ignores the priority and changefreq values.</li>
          <li>Google uses lastmod when it is consistently and verifiably accurate. It should reflect a significant change, not a refreshed copyright year.</li>
          <li>Leaving a URL out of a sitemap does not stop Google crawling or indexing it if it is linked elsewhere. Use noindex when a page should stay out of results.</li>
        </ul>
      </section>
      <section id="seo-impact">
        <h2>What it means for your site</h2>
        <p>The guidance should help teams spend less time chasing harmless error counts. This matters most for online stores, marketplaces, job boards and publishers, where pages expire constantly and a large 404 total is often normal.</p>
        <p>The risk is in the exceptions. A deleted category, a broken migration or a popular old URL can sit inside thousands of harmless entries. Sort by business value, using internal links, backlinks, past clicks and conversions, instead of treating every row equally.</p>
        <p>For local business sites, check old service and location pages after any redesign. Those addresses are often linked from directories and partner websites.</p>
      </section>
      <section id="what-to-do">
        <h2>A practical checklist</h2>
        <p>The order below is our recommendation.</p>
        <ul className="post-list">
          <li>Export the “Not found” URLs from the Page indexing report.</li>
          <li>Flag any that had traffic, backlinks or sales, then restore or redirect those with a true equivalent.</li>
          <li>Remove dead URLs from your XML sitemaps and fix internal links that point to them.</li>
          <li>Check that missing pages return 404 or 410 and do not send visitors to the home page.</li>
          <li>Review sitemap index files for nesting and confirm lastmod dates change only with real updates.</li>
        </ul>
        <p>You can run a quick page-level review with our <A href="/seo-tools/technical-seo-checker">technical SEO checker</A>, and the <A href="/learn-seo/technical-seo">technical SEO guide</A> explains crawling and indexing in more depth.</p>
        <p>Our takeaway: a 404 count is not a health score. Fix the URLs that matter to visitors, and let pages that are truly gone say so.</p>
      </section>
    </>,
  },

  'google-preannounces-december-2026-core-update': {
    readTime: '4 min read',
    takeaways: [
      'Google announced the December 2026 core update on 24 November, before the rollout began, which it had not done for a core update before.',
      'Google says the update improves how Search understands and ranks content for longer, more complex queries, plus personalised results for people who have personalisation on.',
      'There is no start date yet. Google will post a release entry on its Search Status Dashboard when the rollout begins.',
      'Use the gap to finish reviewing the November core update, so you have a clean baseline when December’s update starts.',
    ],
    toc: [
      { id: 'what-google-announced', label: 'What Google announced' },
      { id: 'why-now', label: 'Why Google is giving notice now' },
      { id: 'what-to-do', label: 'What to do before it starts' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Is the December 2026 core update live?', answer: 'Not yet. Google said it is scheduled for December 2026 and will confirm the start on its Search Status Dashboard when the rollout begins.' },
      { question: 'What will the December 2026 core update change?', answer: 'Google says it focuses on understanding and ranking relevant content, including for longer and more complex queries, and on better personalised results for users who have personalisation turned on.' },
      { question: 'Should I change my site before it starts?', answer: 'There is nothing specific to optimise for. Finish reviewing the November update, fix pages that clearly underperform, and record a baseline week so you can measure December’s impact.' },
    ],
    sources: [
      { label: 'Google Search Status Dashboard: ranking history', href: 'https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history' },
      { label: 'Search Engine Land: Google preannounced the December 2026 core update', href: 'https://searchengineland.com/google-preannounced-the-december-2026-core-update-but-it-is-not-live-or-active-yet-502947' },
      { label: 'Search Engine Roundtable: December 2026 core update preannounced', href: 'https://www.seroundtable.com/google-december-2026-core-update-42615.html' },
    ],
    body: <>
      <section id="what-google-announced">
        <h2>What Google announced</h2>
        <p>On 24 November 2026, less than an hour after it marked the November 2026 core update complete, Google added a new entry to its Search Status Dashboard: a December 2026 core update, scheduled for December but not yet live.</p>
        <p>Google said the update concerns how its systems understand and rank relevant content, including longer and more complex queries, and that it will improve personalised results for people who have personalisation turned on. Like other core updates, it applies to all locations and languages, and Google’s usual guidance on core updates applies.</p>
        <p>Google has published plenty of core updates, but this is the first time it has listed one on the dashboard weeks before release. There is no start date or expected rollout length yet.</p>
      </section>
      <section id="why-now">
        <h2>Why Google is giving notice now</h2>
        <p>The same day, Google published a new Search ranking hub that explains how it announces ranking and policy changes. Coverage of the announcement links the advance notice to the UK Competition and Markets Authority’s fair ranking conduct requirement for Google Search, which takes effect on 17 December 2026 and includes advance notice of certain ranking changes.</p>
        <p>In practice, that means site owners may see more updates announced ahead of time from now on, not only this one.</p>
      </section>
      <section id="what-to-do">
        <h2>What to do before it starts</h2>
        <ul className="post-list">
          <li>Finish your November review first. Compare a full week after 24 November with the week before 10 November, keeping the holiday weekend in mind.</li>
          <li>Record a clean baseline: export Search Console performance by page type in the week before the December rollout begins.</li>
          <li>Check pages that answer long, multi-part questions. Make sure they answer the whole question clearly, not just the head term.</li>
          <li>Don’t blame early-December ranking changes on this update until Google confirms it has started.</li>
        </ul>
        <p>Track every confirmed update on our <A href="/google-algorithm-updates">Google algorithm update</A> page, and see the full entry for the <A href="/google-algorithm-updates/december-2026-core-update">December 2026 core update</A>.</p>
      </section>
    </>,
  },

  'google-search-ranking-hub': {
    readTime: '5 min read',
    takeaways: [
      'Google added a Search ranking hub to Search Central on 24 November 2026, with three new pages on ranking principles, update notices and feedback.',
      'Its three principles: users come first, the same standard for every type of result (including AI Overviews), and rigorous testing.',
      'Verified site owners can send feedback on a significant update with Search Console’s Submit Feedback button, naming the update as a hashtag.',
      'From 17 December, UK-serving sites that were manually removed from the index in full get a dedicated appeal route.',
    ],
    toc: [
      { id: 'whats-new', label: 'What Google published' },
      { id: 'principles', label: 'The three ranking principles' },
      { id: 'feedback', label: 'How to send feedback on an update' },
      { id: 'uk-appeal', label: 'The UK indexing appeal' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Does the ranking hub list Google’s ranking factors?', answer: 'No. It explains broad principles and links to existing documentation, but it does not publish a list of ranking signals or how they are weighted.' },
      { question: 'Will feedback through Search Console get my rankings fixed?', answer: 'No. Google says it reviews feedback in aggregate to find systemic issues and does not make manual adjustments for individual URLs.' },
      { question: 'Who can use the UK indexing appeal?', answer: 'Sites that provide content, goods or services to users in the UK and were manually excluded from Google’s index as a whole. The route opens on 17 December 2026.' },
    ],
    sources: [
      { label: 'Google Search Central: Our principles for ranking results', href: 'https://developers.google.com/search/docs/ranking/principles-for-ranking-results' },
      { label: 'Relevant Audience: Google Search ranking hub, principles and feedback', href: 'https://www.relevantaudience.com/seo/google-search-ranking-hub-principles-feedback/' },
      { label: 'PPC Land: Google publishes its search ranking principles', href: 'https://ppc.land/google-publishes-its-search-ranking-principles-23-days-before-a-uk-deadline/' },
    ],
    body: <>
      <section id="whats-new">
        <h2>What Google published</h2>
        <p>On 24 November 2026, Google added a ranking section to its Search Central documentation. A new hub page ties together three new pages: Google’s principles for ranking results, how it keeps site owners informed about ranking updates, and how to submit feedback about ranking changes. It also links to existing guides on how ranking works and how to debug traffic drops.</p>
      </section>
      <section id="principles">
        <h2>The three ranking principles</h2>
        <h3>Users come first</h3>
        <p>Search is meant to serve people looking for information, and Google says it prioritises helpful, reliable content made to benefit people. This restates the people-first guidance site owners already know.</p>
        <h3>The same standard for every type of result</h3>
        <p>Google says web listings, AI Overviews, carousels, images and videos are all judged by how useful they are for the query, with no result type given preferential treatment. It says manual ranking adjustments are limited to legal compliance and its content policies for Search.</p>
        <h3>Rigorous testing</h3>
        <p>Changes are measured for usefulness across the whole results page, using the public Search Quality Rater Guidelines and independent raters. Google says it does not launch a change it cannot show makes results better.</p>
      </section>
      <section id="feedback">
        <h2>How to send feedback on an update</h2>
        <p>When Google rolls out a significant ranking change or actionable policy update listed on the Search Status Dashboard, verified site owners can use the Submit Feedback button in Search Console. The submission has to name the update as a hashtag, for example <code>#NovemberCoreUpdate2026</code>.</p>
        <p>Google asks for specifics: Performance report data, exact queries with country and language, affected and competing URLs, and timing. Feedback is reviewed in aggregate to spot systemic problems, so treat it as a way to flag issues, not a way to recover rankings for one page.</p>
      </section>
      <section id="uk-appeal">
        <h2>The UK indexing appeal</h2>
        <p>From 17 December 2026, sites that serve users in the UK and were manually excluded from Google’s index as a whole get a dedicated appeal route. The link is inactive until then. The date matches when the UK Competition and Markets Authority’s fair ranking requirement for Google Search takes effect.</p>
        <p>The same day Google also pre-announced its <A href="/seo-news/google-preannounces-december-2026-core-update">December 2026 core update</A>, the first core update it has announced ahead of time.</p>
      </section>
    </>,
  },

  'november-2026-core-update-complete': {
    readTime: '4 min read',
    takeaways: [
      'Google’s November 2026 core update started on 10 November and was marked complete on 24 November, after 13 days and 20 hours.',
      'It was the third core update of 2026, after March and May, and Google called it a regular update.',
      'Google suggests comparing a full week after the rollout with the week before it, which puts the comparison over Thanksgiving, Black Friday and Cyber Monday.',
      'Online stores should compare against the same holiday period last year as well as the week before the update.',
    ],
    toc: [
      { id: 'what-happened', label: 'What happened' },
      { id: 'when-to-check', label: 'When to check your data' },
      { id: 'holiday-data', label: 'Reading holiday data' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'When did the November 2026 core update finish?', answer: 'Google marked the rollout complete on 24 November 2026, 13 days and 20 hours after it began on 10 November.' },
      { question: 'When should I compare my Search Console data?', answer: 'Once a full week has passed after 24 November, compare it with the week before 10 November. For stores, also compare with the same holiday week last year.' },
      { question: 'Is another core update coming?', answer: 'Yes. Google has pre-announced a December 2026 core update, scheduled for December with no start date yet.' },
    ],
    sources: [
      { label: 'Google Search Status Dashboard: November 2026 core update', href: 'https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc' },
      { label: 'Search Engine Land: November 2026 core update rollout is now complete', href: 'https://searchengineland.com/google-november-2026-core-update-rollout-is-now-complete-502268' },
      { label: 'Search Engine Journal: Google confirms November 2026 core update is complete', href: 'https://www.searchenginejournal.com/google-november-2026-core-update-complete/598751/' },
    ],
    body: <>
      <section id="what-happened">
        <h2>What happened</h2>
        <p>Google released the November 2026 core update at 10:07 PST on 10 November and marked it complete at 06:03 PST on 24 November. It applied globally and in all languages, and Google described it as a regular update meant to surface relevant, satisfying content from all kinds of sites, with no new guidance.</p>
        <p>It was Google’s third core update of 2026, following the March and May updates, and the eighth ranking update Google confirmed this year. Two days into the rollout, Google also made <A href="/seo-news/gemini-4-hydrogen-ai-mode">Gemini 4 Hydrogen</A> the default model in AI Mode, so AI search visibility may have moved for a different reason in the same fortnight.</p>
      </section>
      <section id="when-to-check">
        <h2>When to check your data</h2>
        <p>Google recommends waiting until a rollout ends, then comparing a full week afterwards with the week before it started. For this update, that means comparing the week after 24 November with 3 to 9 November, broken down by page and query rather than looking at sitewide totals alone.</p>
      </section>
      <section id="holiday-data">
        <h2>Reading holiday data</h2>
        <p>The first full week after the rollout includes US Thanksgiving, Black Friday on 27 November and Cyber Monday on 30 November. Demand swings that week, so a rise or fall in clicks may have nothing to do with rankings.</p>
        <ul className="post-list">
          <li>Watch average position and impressions for your key queries, not just clicks.</li>
          <li>Compare against the same holiday week last year as well as the week before the update.</li>
          <li>Segment by page type, such as categories, products and guides, to see what actually moved.</li>
        </ul>
        <p>See the full timeline on our <A href="/google-algorithm-updates/november-2026-core-update">November 2026 core update</A> page.</p>
      </section>
    </>,
  },

  'gemini-4-hydrogen-ai-mode': {
    readTime: '3 min read',
    takeaways: [
      'Google rolled out Gemini 4 Hydrogen in Search globally on 12 November 2026 and called it the biggest model upgrade to Search yet.',
      'Hydrogen is now the default model in AI Mode, and Google says it handles the hardest questions in AI Overviews.',
      'It arrived two days into the November core update, so AI visibility changes that fortnight may have two causes.',
      'Google has not said the model change affects regular web rankings.',
    ],
    toc: [
      { id: 'what-changed', label: 'What changed' },
      { id: 'why-it-matters', label: 'Why it matters for SEO' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'What is Gemini 4 Hydrogen?', answer: 'A Gemini model Google released on 12 November 2026. It is now the default model in AI Mode and is used for the hardest questions in AI Overviews.' },
      { question: 'Does Gemini 4 Hydrogen change organic rankings?', answer: 'Google has not said so. Commentators expect it mainly to affect AI Overviews and AI Mode, while the November core update affected regular rankings at the same time.' },
    ],
    sources: [
      { label: 'Search Engine Land: Google Search gets major upgrade with Gemini 4 Hydrogen', href: 'https://searchengineland.com/google-search-gets-major-upgrade-with-gemini-4-hydrogen-501867' },
      { label: 'SE Ranking: AI Overviews updates history', href: 'https://seranking.com/blog/ai-overviews/' },
    ],
    body: <>
      <section id="what-changed">
        <h2>What changed</h2>
        <p>On 12 November 2026 Google released Gemini 4 Hydrogen and put it straight into Search for all users globally, describing it as the “biggest model upgrade to Search yet.” Hydrogen became the default model in AI Mode, and Google says AI Overviews now use it for the hardest questions.</p>
        <p>Google highlighted better understanding of nuanced, multi-part questions and richer language understanding across every language AI Mode supports. Two days earlier, Google had made Gemini 4 Carbon available in AI Mode for Google AI Ultra subscribers.</p>
      </section>
      <section id="why-it-matters">
        <h2>Why it matters for SEO</h2>
        <p>The model that writes an AI answer also influences which pages it cites. A new default model can change which sources appear in AI Overviews and AI Mode, even when your organic rankings stay the same.</p>
        <p>Hydrogen landed two days into the <A href="/seo-news/november-2026-core-update-complete">November 2026 core update</A>. If your AI impressions moved between 10 and 24 November, check the Generative AI performance report alongside your regular Performance report, and keep in mind the <A href="/seo-news/search-console-generative-ai-report-bug">reporting bug from 9 to 11 November</A>.</p>
        <p>For tactics on earning citations in AI answers, see our <A href="/learn-seo/ai-seo">AI SEO guide</A>.</p>
      </section>
    </>,
  },

  'search-console-api-branded-queries': {
    readTime: '4 min read',
    takeaways: [
      'On 16 November 2026, Google added three features to the Search Console Search Analytics API.',
      'You can now split branded and non-branded queries, get Google Lens and Circle to Search data, and filter several countries or devices in one request.',
      'Branded data in the API starts on 21 February 2026 and is only available for top-level properties with enough query and impression volume.',
      'All three features were already in the Search Console interface; the change brings them to reporting tools and dashboards.',
    ],
    toc: [
      { id: 'whats-new', label: 'What’s new in the API' },
      { id: 'limits', label: 'Limits to know' },
      { id: 'why-it-matters', label: 'Why it matters' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'How far back does branded query data go in the API?', answer: 'Branded query data in the Search Analytics API starts on 21 February 2026.' },
      { question: 'Can I edit how Google classifies branded queries?', answer: 'No. Google applies the branded or non-branded classification itself, and the API reference describes no way to review or change it.' },
    ],
    sources: [
      { label: 'PPC Land: Search Console API now splits brand traffic', href: 'https://ppc.land/googles-search-console-api-now-splits-brand-traffic-back-to-february-21/' },
    ],
    body: <>
      <section id="whats-new">
        <h2>What’s new in the API</h2>
        <p>Google announced the changes in a Search Central Blog post on 16 November 2026 and updated the Search Analytics API reference the same day. All three work through the <code>searchanalytics.query</code> method.</p>
        <h3>Branded and non-branded queries</h3>
        <p>A new <code>brandedClassification</code> dimension returns BRANDED or NON_BRANDED, so you can compare brand demand with the searches you win on content and products.</p>
        <h3>Google Lens and Circle to Search</h3>
        <p>Setting the type parameter to <code>webMultimodal</code> returns performance from Google Lens, Circle to Search on Android and image uploads in Google Search. Google says this data will also reach BigQuery bulk exports, without a date.</p>
        <h3>Several countries or devices in one request</h3>
        <p>A new <code>filterLists</code> field matches several countries or devices at once, instead of one request per value.</p>
      </section>
      <section id="limits">
        <h2>Limits to know</h2>
        <ul className="post-list">
          <li>Branded data starts on 21 February 2026 and only covers top-level properties with sufficient query and impression volume. Ineligible properties get no rows back.</li>
          <li>The branded filter only supports “equals” and cannot be combined with a query filter in the same request.</li>
          <li>The same dimension cannot appear in both <code>filters</code> and <code>filterLists</code>.</li>
        </ul>
      </section>
      <section id="why-it-matters">
        <h2>Why it matters</h2>
        <p>Brand searches often hide what is really happening to organic performance. A drop in non-branded clicks after a core update can be masked by steady brand demand, and the reverse. Splitting the two in automated reports makes update analysis far clearer, especially for stores and agencies reporting across many sites.</p>
      </section>
    </>,
  },

  'search-console-generative-ai-report-bug': {
    readTime: '3 min read',
    takeaways: [
      'Google confirmed a logging error lowered impressions in Search Console’s Generative AI performance report for 9 to 11 November 2026.',
      'Google says it affected data logging only, not how sites appeared in AI Overviews or AI Mode.',
      'The window overlaps the start of the November 2026 core update on 10 November, so don’t read a dip on those days as an update effect.',
      'It is the second logging issue in the Search version of the AI report, after one that started on 13 August 2026.',
    ],
    toc: [
      { id: 'what-happened', label: 'What happened' },
      { id: 'what-to-do', label: 'What to do with your data' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Did the bug change my site’s visibility in AI Overviews?', answer: 'No. Google says the issue affected data logging only, so it changed what the report shows, not how your pages appeared.' },
      { question: 'Which dates are affected?', answer: '9 to 11 November 2026, in the Generative AI performance report for Search.' },
    ],
    sources: [
      { label: 'Google Search Console Help: Data anomalies in Search Console', href: 'https://support.google.com/webmasters/answer/6211453' },
      { label: 'Search Engine Roundtable: Generative AI performance report data bug, Nov 9–11', href: 'https://www.seroundtable.com/google-generative-ai-performance-report-data-bug-42527.html' },
    ],
    body: <>
      <section id="what-happened">
        <h2>What happened</h2>
        <p>Google added an entry to its Search Console data anomalies page: a logging error decreased impressions in the Generative AI performance report in Search for 9 to 11 November 2026. Google says the issue affects data logging only, and the report shows an annotation on the affected dates.</p>
        <p>The Generative AI performance report, launched in June 2026 and available to all sites since the end of August, shows impressions from AI Overviews and AI Mode. At the time of this bug it did not report clicks.</p>
        <p><b>Update, 1 December 2026:</b> Google has since added <A href="/seo-news/search-console-ai-overviews-clicks-data">clicks and click-through rate to the report</A>.</p>
      </section>
      <section id="what-to-do">
        <h2>What to do with your data</h2>
        <ul className="post-list">
          <li>Exclude 9 to 11 November from any before-and-after comparison of AI impressions.</li>
          <li>Don’t attribute a dip on those days to the <A href="/seo-news/november-2026-core-update-complete">November 2026 core update</A>, which began on 10 November.</li>
          <li>Add a note to client reports so a temporary dip isn’t read as lost AI visibility.</li>
        </ul>
      </section>
    </>,
  },

  'chatgpt-search-volume-20-percent-of-google': {
    readTime: '4 min read',
    takeaways: [
      'OpenAI’s Adam Fry said ChatGPT’s search-like queries are now roughly one-fifth of Google’s query volume.',
      'OpenAI counts a search each time a question sends ChatGPT to the web, a different definition from Google’s.',
      'OpenAI did not say where its Google figure came from, so treat the ratio as a company claim, not market share.',
      'The figure measures queries, not the traffic ChatGPT sends to websites, which outside data puts far behind Google.',
    ],
    toc: [
      { id: 'what-openai-said', label: 'What OpenAI said' },
      { id: 'what-it-measures', label: 'What the figure measures' },
      { id: 'what-to-do', label: 'What it means for your SEO' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Does ChatGPT have 20% of the search market?', answer: 'No. OpenAI compared the volume of search-like queries in ChatGPT with Google’s query volume. That is not a market share figure, and OpenAI did not give a source for Google’s number.' },
      { question: 'Should I stop focusing on Google?', answer: 'No. Google still sends far more traffic to websites. Treat ChatGPT as an additional channel and make sure your key pages can be found and cited there too.' },
    ],
    sources: [
      { label: 'Search Engine Roundtable: OpenAI says ChatGPT is at 20% of Google search volume', href: 'https://www.seroundtable.com/chatgpt-20-percent-google-search-volume-42451.html' },
      { label: 'Search Engine Journal: Google’s search volume is about 5x ChatGPT’s, OpenAI says', href: 'https://www.searchenginejournal.com/googles-search-volume-is-about-5x-chatgpts-openai-says/' },
      { label: 'Ahrefs: ChatGPT has 12% of Google’s search volume', href: 'https://ahrefs.com/blog/chatgpt-has-12-percent-of-googles-search-volume/' },
    ],
    body: <>
      <section id="what-openai-said">
        <h2>What OpenAI said</h2>
        <p>At a press event in early November 2026, Adam Fry, OpenAI’s consumer product lead for ChatGPT, said ChatGPT’s volume of search-like queries is now roughly one-fifth of Google’s. He also said ChatGPT grew from one billion to 1.2 billion weekly users in about two months.</p>
      </section>
      <section id="what-it-measures">
        <h2>What the figure measures</h2>
        <p>OpenAI counts a search each time a question sends ChatGPT to the web. That is a narrower, different definition from a query typed into Google, and OpenAI did not say where its Google volume figure came from. Earlier in 2026, Ahrefs estimated ChatGPT at around 12% of Google’s search volume using its own definition, and found Google sends far more traffic to websites.</p>
        <p>So the number shows that AI search is now a real channel, not that ChatGPT has taken a fifth of Google’s market or a fifth of its traffic.</p>
      </section>
      <section id="what-to-do">
        <h2>What it means for your SEO</h2>
        <ul className="post-list">
          <li>Check that OpenAI’s search crawler can reach your important pages in robots.txt.</li>
          <li>Make key pages easy to quote: clear answers near the top, accurate facts, visible authors and dates.</li>
          <li>Track referral traffic from ChatGPT in analytics alongside Google organic, rather than assuming either way.</li>
        </ul>
        <p>Our <A href="/learn-seo/ai-seo">AI SEO guide</A> covers how to get cited in ChatGPT and Google’s AI features.</p>
      </section>
    </>,
  },

  'chatgpt-shopping-documentation-change': {
    readTime: '3 min read',
    takeaways: [
      'OpenAI changed its “Shopping with ChatGPT Search” documentation in the week before 24 November 2026.',
      'The old text said product results were selected independently and not influenced by OpenAI partnerships; that last part was removed.',
      'The documentation still says product results are not ads, and now points to its own description of how products and merchants are chosen.',
      'Stores should keep product data accurate and crawlable, and watch for any partner programmes that affect visibility.',
    ],
    toc: [
      { id: 'what-changed', label: 'What changed' },
      { id: 'what-it-means', label: 'What it means for stores' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Are ChatGPT product results ads now?', answer: 'The documentation still says product results are not ads. What was removed is the statement that they are not influenced by any OpenAI partnerships.' },
      { question: 'Has OpenAI explained the change?', answer: 'The coverage we reviewed included no statement from OpenAI about the change.' },
    ],
    sources: [
      { label: 'AdExchanger: OpenAI’s new shopping strategy', href: 'https://www.adexchanger.com/daily-news-roundup/tuesday-24112026/' },
    ],
    body: <>
      <section id="what-changed">
        <h2>What changed</h2>
        <p>In the week before 24 November 2026, OpenAI edited its “Shopping with ChatGPT Search” documentation, a change first reported by AI Visibility Journal and picked up by AdExchanger.</p>
        <p>The documentation used to say product results were selected independently by ChatGPT, were not ads, and were not influenced by any OpenAI partnerships. It now says product results are not ads and refers readers to its description of how products and merchants are selected. A line promising links to sites where people can learn more or buy was also shortened to showing available ways to purchase.</p>
        <p>The coverage we reviewed included no statement from OpenAI explaining the change.</p>
      </section>
      <section id="what-it-means">
        <h2>What it means for stores</h2>
        <p>Nothing about this edit tells merchants to change their product pages, but it leaves room for partnerships to play a part in which products ChatGPT shows. If that happens, organic product visibility in ChatGPT could become less predictable.</p>
        <ul className="post-list">
          <li>Keep product titles, prices, availability and structured data accurate on your own site.</li>
          <li>Make sure AI crawlers can reach product and category pages you want recommended.</li>
          <li>Watch OpenAI’s merchant documentation for programmes that affect how products are chosen.</li>
        </ul>
        <p>Our free <A href="/ecommerce-seo-course">Advanced Ecommerce SEO Course</A> will cover AI shopping visibility in depth.</p>
      </section>
    </>,
  },

  'google-business-profile-booking-links': {
    readTime: '3 min read',
    takeaways: [
      'Business owners can now choose which appointment booking and dining reservation partner links appear on their Google Business Profile.',
      'Search Engine Roundtable reported the change from a LinkedIn post by Google’s Lisa Landsman on 23 November 2026.',
      'The Business Profile appeals process has also been reduced to a single form.',
      'Check your profile’s booking links so customers land on the booking flow you prefer.',
    ],
    toc: [
      { id: 'what-changed', label: 'What changed' },
      { id: 'what-to-do', label: 'What to do' },
      { id: 'faq', label: 'Frequently asked questions' },
    ],
    faqs: [
      { question: 'Where do I manage booking links on my Business Profile?', answer: 'Open your Business Profile from Google Search and select Booking, or from Google Maps choose Edit profile and the booking option. You can add links and set a preferred one.' },
      { question: 'Why do links I didn’t add appear on my profile?', answer: 'Third-party providers with an authorised partnership with your business can add and update booking links automatically. The new control lets you choose which of these appear.' },
    ],
    sources: [
      { label: 'L3AD Solutions brief, 24 November 2026 (citing Search Engine Roundtable)', href: 'https://l3adsolutions.com/briefs/2026-11-24' },
      { label: 'SEO Forum: Google wraps November core update and ships Business Profile changes', href: 'https://seoforum.com/news/google-finishes-its-november-2026-core-update-and-ships-several-search-profiles-and-ads' },
      { label: 'Google Business Profile Help: Manage your local business links', href: 'https://support.google.com/business/answer/6218037' },
    ],
    body: <>
      <section id="what-changed">
        <h2>What changed</h2>
        <p>Google Business Profile owners can now choose which appointment booking and dining reservation partner links appear on their profile. Search Engine Roundtable reported the change from a LinkedIn post by Google’s Lisa Landsman on 23 November 2026.</p>
        <p>Until now, booking partners with an authorised relationship with a business could add links that appeared automatically. The new control lets the business decide which partner links customers see. Separately, the Business Profile appeals flow has been reduced from a multi-step process to a single form.</p>
      </section>
      <section id="what-to-do">
        <h2>What to do</h2>
        <ul className="post-list">
          <li>Open your profile’s booking section and remove partner links you no longer use.</li>
          <li>Set your preferred booking link, ideally one that goes straight to the right service rather than a generic page.</li>
          <li>Test the booking journey on a phone, the way most local customers will use it.</li>
        </ul>
        <p>Our free <A href="/local-seo-course">Local SEO Course</A> walks through optimising every part of your Business Profile.</p>
      </section>
    </>,
  },
};

const cta = {
  eyebrow: 'Stay ahead of changes',
  heading: 'Want help reacting to search changes?',
  text: 'We’ll review how this change affects your site and show you the first fixes that protect your traffic. Free, no commitment.',
  label: 'Get my free audit',
  href: '/#contact',
};

export const newsOrder = [...newsMeta].sort((a, b) => b.date.localeCompare(a.date));

export function newsPost(m: NewsMeta): Post {
  const s = stories[m.slug];
  const i = newsOrder.indexOf(m);
  const others = [newsOrder[i + 1], newsOrder[i - 1]].filter(Boolean).slice(0, 2);
  return {
    slug: m.slug,
    title: m.title,
    metaTitle: m.metaTitle ?? m.title,
    description: m.description,
    dek: m.dek,
    eyebrow: m.topic,
    category: m.topic,
    published: publishedOn(m),
    modified: m.modified ?? publishedOn(m),
    readTime: s.readTime,
    image: { src: `/images/news/${m.slug}.png`, alt: `${m.title} (SEO News, ${m.topic})`, width: 1600, height: 900 },
    takeaways: s.takeaways,
    toc: [...s.toc.filter(t => t.id !== 'faq'), { id: 'sources', label: 'Sources' }, { id: 'faq', label: 'Frequently asked questions' }],
    faqs: s.faqs,
    cta: s.cta ?? cta,
    next: [
      ...others.map(o => ({ kicker: o.topic, title: o.title, text: o.dek, href: `/seo-news/${o.slug}`, label: 'Read the story' })),
      { kicker: 'SEO News', title: 'All the latest SEO news', text: 'Google updates, AI search, Search Console and local SEO news in one place.', href: '/seo-news', label: 'See all news' },
    ],
    Body: () => <>
      {s.body}
      <section id="sources">
        <h2>Sources</h2>
        <ul className="post-list news-sources">{s.sources.map(src => <li key={src.href}><a href={src.href} rel="noopener">{src.label}</a></li>)}</ul>
      </section>
    </>,
  };
}

export const getNews = (slug: string) => newsMeta.find(m => m.slug === slug);
