import type { Post } from '../types';

// Article: How to Get Your Voice Heard in AI Search
// Adapted from Google's post under CC BY 4.0; keep the credit line at the end of the body.

const A = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a>;

const checklist = '/downloads/ai-search-citation-checklist.xlsx';

const Shot = ({ name, alt, caption, height = 1000 }: { name: string; alt: string; caption: string; height?: number }) => <figure className="post-shot">
  <img src={`/images/blog/ai-search-conversation/${name}.webp`} alt={alt} width={1600} height={height} loading="lazy" decoding="async" />
  <figcaption>{caption}</figcaption>
</figure>;

const takeaways = [
      'Google’s AI Overviews and AI Mode rest on its core ranking and quality systems, so established SEO advice still applies.',
      'Original content that shows expertise or experience helps fill the gaps in what AI search says about your topic.',
      'Images, video, social posts and honest discussion give you more ways to be part of an answer.',
      'Search Console has new reporting for AI features, and readers can now mark sites as Favorites.',
  ];

const toc = [
      { id: 'conversation', label: 'Search is now a conversation' },
      { id: 'expertise', label: 'Share what you know first-hand' },
      { id: 'multimodal', label: 'Reach people beyond text' },
      { id: 'platforms', label: 'Be active on platforms' },
      { id: 'discussions', label: 'Join the discussion' },
      { id: 'connections', label: 'Help people find you again' },
      { id: 'final', label: 'The bottom line' },
      { id: 'sources', label: 'Sources' },
      { id: 'faq', label: 'Frequently asked questions' },
  ];

const faqs = [
      { question: 'Does SEO still matter for AI search?', answer: 'Yes. Google says its generative AI features are built on its core ranking and quality systems.' },
      { question: 'What is the difference between AEO, GEO and AI SEO?', answer: 'There is no agreed term. People use all of them, and plain SEO, for improving visibility in AI search.' },
      { question: 'Which platforms can I connect to Search Console?', answer: 'TikTok, Instagram, X and YouTube are currently supported.' },
  ];

const sources = [
      { label: 'Google Search Central Blog: How to be heard within the AI search conversation (1 December 2026)', href: 'https://developers.google.com/search/blog/2026/12/the-ai-search-conversation' },
      { label: 'Google Search Central Blog: Deeper insights into Search generative AI and property group performance', href: 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights' },
      { label: 'Google: New Search updates for audience and AI insights', href: 'https://blog.google/products-and-platforms/products/search/discovery-updates-insights/' },
      { label: 'Google Search Central: Optimizing your website for generative AI features', href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' },
      { label: 'Google Search Central: Attribution and factuality in Search generative AI features', href: 'https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality' },
      { label: 'Google Search Central: Creating helpful, reliable, people-first content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
      { label: 'Search Console Help: Generative AI performance report (Search)', href: 'https://support.google.com/webmasters/answer/16984139' },
      { label: 'Search Console Help: Search generative AI control', href: 'https://support.google.com/webmasters/answer/16908024' },
      { label: 'Google Search Central: Analyze social and video content in Search Console', href: 'https://developers.google.com/search/docs/monitor-debug/analyze-social-video-content' },
      { label: 'Google Search Central: Prevent user-generated spam', href: 'https://developers.google.com/search/docs/monitor-debug/prevent-abuse' },
      { label: 'Google Search Central: Favorites guide for publishers', href: 'https://developers.google.com/search/docs/appearance/favorites' },
      { label: 'Google Search Help: Search profiles', href: 'https://support.google.com/websearch/answer/16904498' },
      { label: 'PPC Land: Google lists five ways to be heard in AI search', href: 'https://ppc.land/google-lists-five-ways-to-be-heard-in-ai-search-from-tiktok-to-forums/' },
  ];

function Body() {
  return <>
      <section id="intro" style={{ paddingTop: 0 }}>
        <p className="post-intro">People are searching differently, and many website owners, businesses and creators want to know what they should now do to succeed on Google.</p>
        <p>The reassuring part: AI Overviews and AI Mode are built on the same ranking and quality systems as Google Search. The SEO advice you already know still holds.</p>
        <p>One thing is new, though. Classic SEO grew up around a page of ten blue links. An AI response has a conversation going on inside it. Here is how to get your voice into that conversation, and how to measure it.</p>
      </section>

      <section id="conversation">
        <h2>Search Is Now a Conversation</h2>
        <p>People talk to Google much as they would to another person, in full sentences and even paragraphs. The average AI Mode search is three times as long as a traditional one. Questions are more frequent, more detailed and more specific.</p>
        <Shot name="search-conversation" height={900} alt="A short keyword search compared with a long conversational question, with two figures from Google" caption="Searches are getting longer and arrive in more formats." />
        <p>AI responses also reflect what is being said across the web about products, services and topics: in web pages, blogs, forums, videos and social posts. Ordinary results show this material too. AI responses add links together with the context, gathered into one overview.</p>
        <p>Call the work AEO, GEO, AI SEO or simply SEO. No single name has been agreed.</p>
        <p>Your goal might be traffic. It might also be visibility, with your brand, services or information appearing within the answer. Many sites value both.</p>
      </section>

      <section id="expertise">
        <h2>Share What You Know First-Hand</h2>
        <p>You may already be part of the conversation. New Search Console reporting helps you find out.</p>
        <p>The Insights report is gaining figures for generative AI features: how often links to your content appear, and your impression share. Use them to see what is working. Then look for gaps. Which important query groups could do better? Which topics did you expect to see but cannot find?</p>
        <p>Fill those gaps with original content that shows expertise, experience or both.</p>
        <p><strong>For example:</strong> instead of another list of ten things to consider when buying running shoes, a shop could publish its own tests of how shoes perform on concrete, dirt or sticky clay. A restaurant could film what it is like to eat on its patio.</p>
        <Shot name="generic-vs-firsthand" alt="Generic page topics compared with first-hand versions for four businesses" caption="Illustrative examples of generic and first-hand content." />
        <p>The generative AI performance report now shows clicks and average CTR as well as impressions, so you can see which pages bring visitors from AI Overviews and AI Mode.</p>
        <Shot name="search-console-metrics" height={900} alt="Metrics in the Search Console Insights report and generative AI performance report" caption="Two reports, two views of your AI visibility." />
      </section>

      <section id="multimodal">
        <h2>Reach People Beyond Text</h2>
        <p>One in five AI Mode searches worldwide use voice, images or documents. These are called multimodal searches.</p>
        <p>Adding good images and video to your text can help you reach people searching with Google Lens, Circle to Search and similar tools.</p>
        <p><strong>For example:</strong> someone photographs a broken bicycle part and asks what it is and how to repair it. A page with pictures of that part and repair instructions, or a video, may be better placed than text alone.</p>
        <Shot name="photo-search" alt="A photo of a broken bicycle part leading to a page with photos, steps and video" caption="A photo search can lead to pages that show the part and explain the repair." />
        <p>Multimodal reporting in Search Console shows which pages benefit from these searches.</p>
      </section>

      <section id="platforms">
        <h2>Be Active on Platforms</h2>
        <p>Social and video platforms are where people swap experiences and observations. Searchers want those views, and Google includes them in Search, AI responses among them.</p>
        <p>Posting and replying on social media, or sharing short and long videos, lets you join the conversation away from your website.</p>
        <p>Since July, Search Console has let you link social and video accounts as platform properties. It supports TikTok, Instagram, X and YouTube, and now reports how that content appears in generative AI features.</p>
        <Shot name="platforms" height={900} alt="YouTube, TikTok, Instagram and X connected to Search Console as platform properties" caption="Connect your accounts to see how they perform." />
        <p>A cross-property report is also rolling out gradually. It brings your reach on Search, Discover and Google News into one view, with a separate breakdown for AI features.</p>
      </section>

      <section id="discussions">
        <h2>Join the Discussion</h2>
        <p>People talk in many other places: forums, blog comments and reviews. Where relevant and helpful, those discussions can inform AI responses.</p>
        <p>It is fine to take part in conversations about your products, services or field. Do it genuinely. Paying people to praise you without saying so is not authentic, and it helps less than it may seem. Google’s systems favour quality and work to block spam.</p>
        <Shot name="discussions" height={900} alt="What to do and what to avoid when joining online discussions" caption="Helpful and honest wins over promotional." />
        <p>Follow the rules of any site you post on. If you host discussions yourself, guard them against <A href="https://developers.google.com/search/docs/monitor-debug/prevent-abuse">user-generated spam</A>.</p>
      </section>

      <section id="connections">
        <h2>Help People Find You Again</h2>
        <p>People like to return to sites and creators they trust. Google says use of Preferred Sources has grown more than seven times this year, and people are twice as likely to click through to those sites.</p>
        <p>Preferred Sources and Discover’s Follow are now one feature called <strong>Favorites</strong>. It tells Google that someone wants more of your content.</p>
        <p>You can add a <A href="https://developers.google.com/search/docs/appearance/favorites">Favorite button</A> to your site. For readers who choose you, your pages are more likely to appear as supporting links in AI Mode and AI Overviews, with a Favorite badge.</p>
        <Shot name="favorites" height={900} alt="Three steps showing how a Favorite leads to a badge in AI answers, with two figures from Google" caption="Favorites is a personal signal from your readers." />
        <p>A <A href="https://support.google.com/websearch/answer/16904498">Search profile</A> gathers your website, social accounts, videos, posts and links in one place. People who favourite it may see more of that content across Search and Discover.</p>
        <p>Google has also announced a Connected Apps Platform, which lets people bring their favourite apps into the conversation.</p>
      </section>

      <section id="final">
        <h2>The Bottom Line</h2>
        <p>Whatever name you give it, the aim is the same: be worth including in the conversation. Google says it will keep listening to feedback and share more guidance over time.</p>
        <p>To put this into practice, <a href={checklist} download>download our free checklist (Excel)</a>.</p>
        <p><em>Adapted from <A href="https://developers.google.com/search/blog/2026/12/the-ai-search-conversation">How to be heard within the AI search conversation</A> by Danny Sullivan, Google Search Central Blog, licensed under <A href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</A>. The text has been reworded and shortened, and images and links to our resources added. Google does not endorse this version.</em></p>
      </section>

      <section id="sources">
        <h2>Sources</h2>
        <ul className="post-list">
          {sources.map(s => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
        </ul>
      </section>
  </>;
}

export const post: Post = {
  slug: 'how-to-be-heard-ai-search-conversation',
  title: 'How to Get Your Voice Heard in AI Search',
  metaTitle: 'How to Get Your Voice Heard in AI Search',
  description: 'Google explains how to join the AI search conversation: original content, images and video, social platforms, discussions and Favorites.',
  dek: 'Google’s latest advice on showing up in AI Overviews and AI Mode, explained in plain words.',
  eyebrow: 'AI SEO',
  category: 'AI SEO',
  published: '2026-12-03',
  modified: '2026-12-03',
  readTime: '5 min read',
  image: { src: '/images/blog/ai-search-conversation/cover.png', alt: 'How to get your voice heard in AI search, shown beside a search question and the places an answer can draw from', width: 1600, height: 900 },
  takeaways,
  toc,
  faqs,
  cta: {
      eyebrow: 'Free AI visibility review',
      heading: 'Want your business in the conversation?',
      text: 'Send us your website and we will show you what to fix first. Free, no commitment.',
      label: 'Get my free audit',
      href: '/#contact',
    },
  Body,
};
