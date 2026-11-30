import type { Post } from '../types';

// Article: How to Optimize a Blog Page for AI and SEO
// Edit the copy below; headings with an `id` must match the entries in `toc`.
// Example images live in /public/images/blog/optimize-blog-page/.

const faqs = [
  {
    question: 'Is optimizing for AI different from SEO?',
    answer: 'Mostly no. Google says its AI features need no special optimization beyond SEO best practices. The difference is focus: you also want clear, quotable answers and real experience on the page.',
  },
  {
    question: 'How long should a blog post be for AI and SEO?',
    answer: 'As long as it takes to answer the question well. Google says there is no ideal page length, so cut filler instead of padding to a word count.',
  },
  {
    question: 'Do I need FAQ or other schema to show up in AI Overviews?',
    answer: 'No. Structured data isn’t required for Google’s AI features. It is still worth adding Article or BlogPosting markup because it helps with rich results.',
  },
  {
    question: 'Should I update old blog posts?',
    answer: 'Yes, if they are out of date or missing the steps in this guide. Change the “Last updated” date only when the content really changes.',
  },
  {
    question: 'Can I use AI to write my blog posts?',
    answer: 'Yes, as long as the result is helpful, accurate and meets Google’s spam policies. Add your own experience and examples, and check every fact before you publish.',
  },
];

const checklist = [
  'The main question is answered in the first 1 to 2 sentences',
  'H2 headings are real questions people search',
  'Each section answers its heading in the first sentence',
  'At least one first-hand example, case or screenshot',
  'Vague claims replaced with numbers, names and dates',
  'Steps in numbered lists, comparisons in a table',
  'Author byline linked to an author page, plus a “Last updated” date',
  'Sources linked for every fact you didn’t create yourself',
  'Page is indexable, snippets allowed, not blocked in robots.txt',
  '2 to 3 internal links to and from related posts',
  'Your own images with descriptive alt text',
  'SEO title under 60 characters and a meta description under 160',
];

const technicalChecks = [
  <>Inspect the URL in Google Search Console and confirm “URL is on Google”.</>,
  <>Don’t block the post in robots.txt, and don’t use <code>nosnippet</code> or <code>max-snippet:0</code> on it.</>,
  <>Keep the main text in the HTML, not inside images or content that only loads after a click.</>,
  <>Link to the post from 2 or 3 related posts, using descriptive anchor text.</>,
  <>Use your own images with clear alt text that says what the image shows.</>,
  <>Add Article or BlogPosting structured data with the author and dates. It isn’t required for AI features, but it helps with rich results.</>,
  <>If you want to appear in ChatGPT search, don’t block OpenAI’s search crawler, OAI-SearchBot, in robots.txt. Our free <a href="/seo-tools/technical-seo-checker">Technical SEO Checker</a> shows which crawlers can reach a page.</>,
];

const myths = [
  { myth: 'You need an llms.txt file', google: 'Google Search doesn’t use llms.txt or other “special” AI files.' },
  { myth: 'Break pages into tiny chunks', google: 'There’s no need to split content into small pieces, and no ideal page length.' },
  { myth: 'Write in a special “AI style”', google: 'No special writing style is needed. AI systems understand synonyms and meaning.' },
  { myth: 'Get mentions anywhere you can', google: 'Artificial mentions don’t help, and spam systems filter manipulation.' },
  { myth: 'Add special “AI schema”', google: 'Structured data isn’t required for AI search and there’s no special markup. Keep using it for rich results.' },
];

const googleAiGuide = 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide';
const googleHelpful = 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content';

function Shot({ name, alt, caption, width, height }: { name: string; alt: string; caption: string; width: number; height: number }) {
  return <figure className="post-shot">
    <img src={`/images/blog/optimize-blog-page/${name}.webp`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>;
}

function Body() {
  return <>
    <p className="post-intro"><strong>To optimize a blog page for AI and SEO, write it for people first: answer the question in the opening lines, use headings that match real searches, add first-hand experience and real numbers, put comparisons in tables, show who wrote it, and make sure search engines can index the page.</strong></p>
    <p>These are the same things that help a page rank on Google, and they also make your answers easy for AI Overviews, AI Mode, ChatGPT and Perplexity to quote. Below are the 7 steps, each with a before-and-after example you can copy today.</p>

    <section id="how-ai-uses-blogs">
      <h2>How Google and AI answers use your blog page</h2>
      <p>AI search still runs on SEO. Google’s own guide says its AI features don’t need a special kind of optimization, and that a page must be indexed and eligible to show a snippet before it can appear in them (<a href={googleAiGuide} target="_blank" rel="noopener noreferrer">Google Search Central</a>).</p>
      <p>What changes is how your page gets used:</p>
      <div className="post-table"><table>
        <caption>How search engines and AI tools use a blog page</caption>
        <thead><tr><th scope="col">Where people search</th><th scope="col">What happens to your page</th><th scope="col">What you need</th></tr></thead>
        <tbody>
          <tr><th scope="row">Google results</th><td>The page is ranked and shown as a link</td><td>A page that ranks for the search</td></tr>
          <tr><th scope="row">AI Overviews and AI Mode</th><td>A passage is summarized and your page is cited as a source</td><td>A clear answer that is easy to quote</td></tr>
          <tr><th scope="row">ChatGPT, Perplexity</th><td>Your brand or page is named in the answer</td><td>Content these tools can find and trust</td></tr>
        </tbody>
      </table></div>
      <Shot name="ai-overview-citation" width={1136} height={515}
        alt="Example search for “what is local seo” with an AI Overview that cites yourwebsite.com as its source, above the normal blue-link result"
        caption="The goal: rank the page, and make the answer on it easy to quote and cite." />
    </section>

    <section id="answer-first">
      <h2>Step 1: Answer the question in the first lines</h2>
      <p>Put the direct answer in the first one or two sentences, then explain. Readers decide in seconds whether a page has what they need, and an AI answer looks for a clear sentence it can lift.</p>
      <Shot name="answer-first-example" width={1136} height={576}
        alt="Before and after: a vague intro about the digital world replaced by a first sentence that defines local SEO"
        caption="Before: an intro that delays the answer. After: the answer in the first sentence." />
      <p><strong>How to do it:</strong> write the question at the top of your draft, answer it in one sentence under 30 words, then use the rest of the page to explain how, why, how much and how long.</p>
    </section>

    <section id="question-headings">
      <h2>Step 2: Use headings that match real questions</h2>
      <p>Turn vague headings into the questions your readers actually type. Google recommends organizing content with clear sections and headings, and question-style headings help both readers and search find the exact part that answers them.</p>
      <Shot name="question-headings-example" width={1136} height={474}
        alt="Page outline before and after: Overview, Benefits, Our process and Final thoughts become What is local SEO, How long does it take, How much does it cost and Can I do it myself"
        caption="Vague headings rewritten as the questions people search." />
      <h3>Where to find the questions</h3>
      <ul className="post-list">
        <li>People Also Ask boxes on Google for your main keyword</li>
        <li>The Queries report in Google Search Console, filtered for words like how, what, why and cost</li>
        <li>Questions customers ask on calls, in emails and in reviews</li>
      </ul>
      <p>Answer each heading in its first sentence, the same way as Step 1.</p>
    </section>

    <section id="first-hand-experience">
      <h2>Step 3: Add first-hand experience</h2>
      <p>Add what only you know: what you tested, what happened and what you learned. Google says offering a unique point of view, such as first-hand experience, will likely matter more over time than any other suggestion in its guide (<a href={googleAiGuide} target="_blank" rel="noopener noreferrer">Google Search Central</a>).</p>
      <Shot name="first-hand-experience-example" width={1136} height={526}
        alt="Before and after: a generic line about local SEO replaced by a client example where a Dallas turf installer reached 76 keywords in the top 3"
        caption="Generic advice versus a result you saw yourself." />
      <h3>Easy ways to add experience to any post</h3>
      <ul className="post-list">
        <li>A short case from a client or your own site, with the result</li>
        <li>Your own screenshots and photos, not stock images</li>
        <li>A mistake you made and what you would do differently</li>
        <li>A clear opinion, with the reason behind it</li>
      </ul>
    </section>

    <section id="real-numbers">
      <h2>Step 4: Swap vague claims for real numbers</h2>
      <p>Replace words like “massive” and “many” with numbers, names, dates and places. Specific facts are easier to trust, and an AI answer can quote them word for word.</p>
      <Shot name="real-numbers-example" width={1136} height={574}
        alt="Before and after: “we grew traffic massively” replaced by Roller Skate USA’s organic clicks growing from 310 to 6.49K, measured in Google Search Console"
        caption="A vague claim versus a number a reader can check." />
      <p><strong>Quick check:</strong> read each paragraph and ask, “Could a reader check this?” If not, add the number, the source or the example that proves it. If you don’t have the number, cut the claim.</p>
    </section>

    <section id="lists-tables">
      <h2>Step 5: Turn steps into lists and comparisons into tables</h2>
      <p>When you explain a process, use a numbered list. When you compare options, use a table. Both are easier to skim than long paragraphs and easier for search to pull out.</p>
      <p><strong>Before:</strong> “SEO helps you rank on Google, while AEO is more about being the answer, and GEO is when AI tools mention your brand, although they all overlap in many ways.”</p>
      <p><strong>After:</strong></p>
      <div className="post-table"><table>
        <caption>SEO vs AEO vs GEO</caption>
        <thead><tr><th scope="col"></th><th scope="col">Goal</th><th scope="col">Where it shows up</th></tr></thead>
        <tbody>
          <tr><th scope="row">SEO</th><td>Rank your pages</td><td>Google search results</td></tr>
          <tr><th scope="row">AEO (answer engine optimization)</th><td>Be the direct answer</td><td>Featured snippets, AI Overviews</td></tr>
          <tr><th scope="row">GEO (generative engine optimization)</th><td>Get your brand named</td><td>ChatGPT, Perplexity, Gemini</td></tr>
        </tbody>
      </table></div>
      <p>Keep tables small: 3 to 6 rows, short cells, and a clear header row.</p>
    </section>

    <section id="author">
      <h2>Step 6: Show who wrote it and why to trust them</h2>
      <p>Give every post a real author byline that links to an author page. Google’s helpful content guide asks whether it is clear to visitors who wrote the content, and whether bylines lead to more information about the author (<a href={googleHelpful} target="_blank" rel="noopener noreferrer">Google Search Central</a>).</p>
      <Shot name="author-byline-example" width={1136} height={521}
        alt="Before and after: “Posted by admin” replaced by an author box for Arslan Tariq, AI SEO Specialist with 7+ years in SEO, with an updated date"
        caption="An anonymous post versus a named author with experience and a date." />
      <h3>Add these to every post</h3>
      <ul className="post-list">
        <li>A real name that links to an author page with experience, results and a LinkedIn profile</li>
        <li>A “Last updated” date, changed only when you actually update the content</li>
        <li>Links to the sources behind your facts</li>
        <li>A short note if you used AI to help write the post</li>
      </ul>
      <p>Google warns against changing a page’s date to make it look fresh when the content hasn’t really changed, and against made-up author profiles.</p>
    </section>

    <section id="technical">
      <h2>Step 7: Make sure search engines can read the page</h2>
      <p>Great writing doesn’t help if the page can’t be indexed. Google’s AI features only use pages that are indexed and eligible to show a snippet (<a href={googleAiGuide} target="_blank" rel="noopener noreferrer">Google Search Central</a>).</p>
      <Shot name="indexable-page-example" width={1136} height={463}
        alt="A robots meta tag changed from noindex, nosnippet to index, follow, then checked in Search Console URL Inspection showing URL is on Google"
        caption="Remove noindex and nosnippet, then confirm the page in URL Inspection." />
      <h3>Technical checks for every blog post</h3>
      <ol className="post-steps">{technicalChecks.map((c, i) => <li key={i}><span aria-hidden="true">{i + 1}</span>{c}</li>)}</ol>
    </section>

    <section id="myths">
      <h2>5 “AI SEO” tricks Google says you don’t need</h2>
      <p>A lot of AI SEO advice adds work without results. Google’s guide calls these out directly (<a href={googleAiGuide} target="_blank" rel="noopener noreferrer">Google Search Central</a>):</p>
      <div className="post-table"><table>
        <caption>AI SEO myths and what Google says</caption>
        <thead><tr><th scope="col">Myth</th><th scope="col">What Google says</th></tr></thead>
        <tbody>{myths.map(m => <tr key={m.myth}><th scope="row">{m.myth}</th><td>{m.google}</td></tr>)}</tbody>
      </table></div>
      <p>Google also warns against making separate pages for every variation of a question. It treats that as scaled content abuse. For the bigger picture, read our guide to <a href="/learn-seo/ai-seo">getting cited in AI Overviews, AI Mode and ChatGPT</a>.</p>
    </section>

    <section id="checklist">
      <h2>Blog page checklist before you hit Publish</h2>
      <p>Copy this list into your publishing routine:</p>
      <ul className="post-list">{checklist.map(c => <li key={c}>{c}</li>)}</ul>
      <aside className="post-callout">
        <p className="t">Sources</p>
        <p><a href={googleAiGuide} target="_blank" rel="noopener noreferrer">Optimizing your website for generative AI features</a> and <a href={googleHelpful} target="_blank" rel="noopener noreferrer">Creating helpful, reliable, people-first content</a>, Google Search Central.</p>
      </aside>
    </section>
  </>;
}

export const post: Post = {
  slug: 'how-to-optimize-blog-page-for-ai-and-seo',
  title: 'How to Optimize a Blog Page for AI and SEO',
  metaTitle: 'How to Optimize a Blog Page for AI and SEO (7 Steps)',
  description: 'Optimize your blog page for Google and AI answers in 7 steps, with before-and-after examples you can copy today.',
  dek: 'Seven steps, each with a before-and-after example, to help your blog posts rank on Google and get quoted in AI Overviews, ChatGPT and Perplexity.',
  eyebrow: 'AI SEO · Blog optimization guide',
  category: 'AI SEO',
  published: '2026-11-30',
  modified: '2026-11-30',
  readTime: '9 min read',
  image: {
    src: '/images/blog/optimize-blog-page-for-ai-and-seo.png',
    alt: 'How to Optimize a Blog Page for AI and SEO, with an AI Overview card citing a source',
    width: 1600,
    height: 900,
  },
  takeaways: [
    'Google says its AI features need no special optimization: SEO best practices still apply.',
    'Answer the main question in the first one or two sentences.',
    'Use headings that match the questions people actually search.',
    'First-hand experience and real numbers make a page easier to trust and to quote.',
    'Put steps in numbered lists and comparisons in tables.',
    'Show a real author, an honest updated date and your sources.',
    'A page must be indexed and allowed to show a snippet to appear in Google’s AI features.',
  ],
  toc: [
    { id: 'how-ai-uses-blogs', label: 'How Google and AI use your blog' },
    { id: 'answer-first', label: 'Step 1: Answer first' },
    { id: 'question-headings', label: 'Step 2: Question headings' },
    { id: 'first-hand-experience', label: 'Step 3: First-hand experience' },
    { id: 'real-numbers', label: 'Step 4: Real numbers' },
    { id: 'lists-tables', label: 'Step 5: Lists and tables' },
    { id: 'author', label: 'Step 6: Show who wrote it' },
    { id: 'technical', label: 'Step 7: Technical checks' },
    { id: 'myths', label: 'AI SEO myths to skip' },
    { id: 'checklist', label: 'Pre-publish checklist' },
    { id: 'faq', label: 'Frequently asked questions' },
  ],
  faqs,
  askSuggestions: [
    {
      question: 'Summarize this article',
      answer: `Write blog pages for people first; the same work helps you rank on Google and get quoted in AI answers.
- **Answer first:** put the answer in the first one or two sentences.
- **Question headings:** use the questions people actually search.
- **Experience and numbers:** add what you tested and what happened, with real figures.
- **Lists and tables:** for steps and comparisons.
- **Author and dates:** a real byline, an honest "Last updated" date and sources.
- **Technical:** the page must be indexed and allowed to show a snippet.`,
      section: 'how-ai-uses-blogs',
    },
    {
      question: 'Do I need llms.txt or special schema for AI?',
      answer: `Not for Google. Google says Search doesn't use llms.txt, and there is no special schema for AI features.
- Structured data isn't required for AI Overviews or AI Mode.
- Keep Article or BlogPosting markup anyway: it helps with rich results.`,
      section: 'myths',
    },
    {
      question: 'What should I check before publishing a blog post?',
      answer: `Run through the checklist:
- Answer in the first 1 to 2 sentences, and question-style H2s
- At least one first-hand example, real numbers instead of vague claims
- Steps in lists, comparisons in a table
- Author byline, honest updated date, sources linked
- Indexable, snippets allowed, 2 to 3 internal links, descriptive alt text`,
      section: 'checklist',
    },
  ],
  cta: {
    eyebrow: 'Free SEO audit',
    heading: 'Want your blog cited in AI answers?',
    text: 'We audit and rewrite blog pages so they rank on Google and get quoted in AI Overviews, ChatGPT and Perplexity. Send us your website and we’ll reply with the first fixes we’d make.',
    label: 'Get my free audit',
    href: '/#contact',
  },
  next: [
    { kicker: 'Guide', title: 'AI SEO: Get Cited in AI Answers', text: 'How AI search chooses the sources it cites, and how to become one of them.', href: '/learn-seo/ai-seo', label: 'Read the guide' },
    { kicker: 'Service', title: 'AI SEO Services', text: 'Get cited in Google AI Overviews, ChatGPT and Perplexity on top of proven organic SEO.', href: '/ai-seo-services', label: 'Explore the service' },
    { kicker: 'Free tool', title: 'On-Page SEO Checker', text: 'Check a blog post’s title, headings, images and links in seconds.', href: '/seo-tools/on-page-seo-checker', label: 'Check a page' },
  ],
  Body,
};
