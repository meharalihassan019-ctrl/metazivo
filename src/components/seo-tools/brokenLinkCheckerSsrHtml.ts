export const BROKEN_LINK_CHECKER_FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Is there a free broken link checker with no page limit?",
    a: "Limits vary by tool. This one is free to use and the limit for each scan shows near the scan box. Check it before a big run. If your site is larger than the limit scan it in sections or use a desktop crawler."
  },
  {
    q: "How often should I run a broken link check?",
    a: "Monthly suits most sites. Weekly suits sites that publish daily. Run one straight after a migration or redesign or bulk delete. Scan before a big campaign too because paid traffic landing on a dead page wastes budget."
  },
  {
    q: "Why does the checker flag a link as broken when it opens in my browser?",
    a: "Many servers block automated requests. A browser sends cookies and headers a checker doesn't so the server may answer 403 or 429 to the tool and 200 to you. Rescan slower and open the link by hand. If it loads treat it as a false alarm."
  },
  {
    q: "Can I check a site I do not own?",
    a: "Yes. A scan reads public pages only so you don't need access. It's handy for auditing a prospect's site before a pitch or checking a resource page you want to link to. Keep the pace gentle and respect robots.txt."
  },
  {
    q: "Should I redirect all 404s to the homepage?",
    a: "No. A blanket homepage redirect can look like a soft 404 to Google and it confuses visitors. Redirect only when the new page covers the same topic. Otherwise return a 404 or 410."
  },
  {
    q: "How do I find 404 URLs in Google Search Console?",
    a: "Open the Pages report under Indexing. Look for reasons like Not found 404 and Soft 404. Click a reason to see the affected URLs and export them. Then run them through the checker to confirm their current status."
  },
  {
    q: "How do I find broken backlinks pointing to my site?",
    a: "Use a backlink tool such as Ahrefs. Filter the backlink report for target pages that return 404. Those are links pointing at dead URLs. Redirect each URL to a close match and you win the link value back."
  },
  {
    q: "Does nofollow stop a broken link from causing harm?",
    a: "No. The nofollow attribute tells search engines not to pass endorsement through a link. The link still leads to an error so visitors still hit a dead end. Fix the URL or remove the link."
  },
  {
    q: "Can it scan JavaScript rendered pages and single page apps?",
    a: "That depends on the tool. Basic scanners read raw HTML so links that JavaScript adds after loading may not appear. Check what this tool supports before trusting results on a single page app. A crawler that renders JavaScript can fill the gap."
  },
  {
    q: "What does the Metazivo tool export and how many links can it check?",
    a: "It exports scan results as a CSV you can open in any spreadsheet. Check the tool page for the current limit on links per scan. Limits can change as the tool grows."
  }
];

export const BROKEN_LINK_CHECKER_SSR_HTML = `
<main>
  <article itemscope itemtype="https://schema.org/WebApplication">
    <nav aria-label="Breadcrumb">
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/seo-tools">Free Tools</a></li>
        <li aria-current="page">Broken Link Checker</li>
      </ol>
    </nav>

    <h1 itemprop="name">Free Broken Link Checker: Find Broken Links &amp; 404 Errors for Better SEO</h1>

    <p itemprop="description">A visitor clicks a link on your site and hits a blank error page. They leave. You never hear about it. That's how most dead links live on a website. Quietly and for months. A free broken link checker finds them fast by requesting every URL and reporting what comes back. Run the tool above first. Then read on to see what the results mean and which fixes matter most.</p>

    <p>Want a wider health check before you start? Try the <a href="/tools/seo-audit-checker">free SEO audit checker</a> and see where else the site leaks.</p>

    <section>
      <h2>What Is a Link Checker and How Does It Find Broken Pages?</h2>
      <p>A link checker is a tool that requests each URL on a page and records the status code the server sends back. A working link returns 200. A broken page returns an error like 404. The report shows which links failed and where they sit.</p>
      <p>A web page is plain text with HTML tags around it. Every link sits inside an anchor tag with an address attached. The checker reads each address and sends a request to it. Then it logs the reply. That's the whole trick.</p>

      <h3>How a Crawler or Spider Tool Reads Your Hyperlinks</h3>
      <p>People call these programs crawlers or spider tools. Same job either way. They follow links from page to page and record what they find. Some only test the links on the page you give them. Others follow every internal link and map the whole site.</p>
      <p>A hyperlink isn't just blue underlined text. Images use links too. So do stylesheets and scripts. A common audit find is a missing CSS file that wrecked a page layout for weeks while every visible link worked fine.</p>

      <h3>Validators and Link Finders and Single URL Tools</h3>
      <p>These names get mixed up all the time. They aren't the same thing.</p>
      <table>
        <thead>
          <tr><th>Tool type</th><th>What it does</th><th>Best use</th></tr>
        </thead>
        <tbody>
          <tr><td>Link checker</td><td>Tests if each link works</td><td>Finding dead links</td></tr>
          <tr><td>Validator</td><td>Tests code against rules</td><td>Fixing HTML errors</td></tr>
          <tr><td>Link finder</td><td>Lists links on a page</td><td>Mapping what exists</td></tr>
          <tr><td>URL checker tool</td><td>Tests one address</td><td>Quick spot check</td></tr>
        </tbody>
      </table>
      <p>Metazivo's tool works as a free link checker and sits easily inside a wider SEO tool kit. Treat any link checking tool as a smoke alarm. It tells you where the fire is and doesn't put it out.</p>
    </section>

    <section>
      <h2>What Do 404 Errors and 4xx Response Codes Mean?</h2>
      <p>A 404 error means the server can't find the URL someone asked for. It belongs to the 4xx family of response codes which all signal a problem with the request. Other codes mean different things. A 301 is a redirect and a 500 is a server fault.</p>
      <p>Status codes look like noise until you sort them. Here's the short version.</p>
      <table>
        <thead>
          <tr><th>Code</th><th>Meaning</th><th>Real problem?</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr><td>200</td><td>Page works</td><td>No</td><td>None</td></tr>
          <tr><td>301</td><td>Moved for good</td><td>Only in long chains</td><td>Update link to final URL</td></tr>
          <tr><td>302</td><td>Moved for now</td><td>Sometimes</td><td>Check it's meant to be temporary</td></tr>
          <tr><td>404</td><td>Not found</td><td>Yes if linked</td><td>Restore or redirect or remove</td></tr>
          <tr><td>410</td><td>Gone on purpose</td><td>No</td><td>Remove links to it</td></tr>
          <tr><td>403</td><td>Access blocked</td><td>Maybe</td><td>Test in a browser</td></tr>
          <tr><td>429</td><td>Too many requests</td><td>Usually a false alarm</td><td>Rescan slower</td></tr>
          <tr><td>5xx</td><td>Server fault</td><td>Yes</td><td>Check hosting</td></tr>
          <tr><td>Timeout</td><td>No reply</td><td>Maybe</td><td>Retry later</td></tr>
        </tbody>
      </table>
      <p>Two codes cause most of the confusion. A 403 or a 429 often means the server didn't like the checker and nothing is actually broken. More on that later.</p>

      <h3>What a Soft 404 Is</h3>
      <p>A soft 404 is a page that says not found to visitors but sends a 200 status to search engines. Google treats it as an error anyway and it still burns crawl budget. Fix it by returning a real 404 or 410 or by redirecting to a close match.</p>
      <p>Google's own documentation says a custom 404 page made for visitors must still return a real 404 status. Plenty of sites miss that. The page looks right and the header says everything's fine.</p>
      <p>Google has also said soft 404s eat crawl budget even with a 200 status. In WordPress they often come from empty category and tag archives. The page loads with no posts on it. Search engines see a thin page and flag it.</p>

      <h3>DNS and Server Website Errors</h3>
      <p>A dead domain or a failed DNS lookup is a different kind of website error. No status code comes back at all. Checkers usually label these as failed or unreachable. Outgoing links to expired domains show up here a lot.</p>

      <h3>A Quick 404 Error Checker Test</h3>
      <p>Want to test one URL without any tool? Open a terminal and run this.</p>
      <pre><code>curl -I https://metazivo.com/old-page</code></pre>
      <p>Read the first line of the reply. If it says 404 the page is missing. If it says 200 but the page looks empty you've found a soft 404.</p>
    </section>

    <section>
      <h2>Do Broken Links Hurt SEO and Search Rankings?</h2>
      <p>Broken links don't trigger a direct Google penalty. They hurt SEO in quieter ways. They waste crawling time and kill link value from backlinks that point to dead pages. They also push visitors away. Fix the ones tied to rankings and traffic first.</p>

      <h3>When a 404 Costs You Rankings</h3>
      <p>A 404 on a page nobody links to costs you nothing. Trouble starts when other sites link to a URL you deleted. Those links point at nothing so their value goes nowhere. A 301 redirect to a close match sends that value to a live page.</p>
      <p>Search engines also keep requesting dead URLs for a while. That's crawl time spent on nothing instead of your new pages. Plenty of search engine optimization checklists list broken links as step one. It's a fair place to start because the fixes are small and clear.</p>

      <h3>The User Experience Cost</h3>
      <p>Visitors don't read status codes. They just see a dead end. A broken download button on a service page costs real enquiries. That usability damage shows up as people leaving and not as a ranking drop. So it's easy to miss in reports.</p>

      <h3>Which Pages to Fix First</h3>
      <p>Not every dead link deserves the same urgency. This is the order I'd use.</p>
      <ol>
        <li>Dead URLs that other sites link to</li>
        <li>Broken links on pages that get steady traffic</li>
        <li>Links on pages built around your keyword research targets</li>
        <li>Everything else in the batch</li>
      </ol>
      <p>Most on page fixes take minutes. Pair them with other quick SEO tasks like checking titles and sitemap entries in the same sitting.</p>
    </section>

    <section>
      <h2>How to Find Broken Links on Your Website Step by Step</h2>
      <p>To find broken links on a website paste the URL into the checker and pick single page or full crawl. Run the scan and filter the results for 4xx codes. Then export the list and fix each URL. Start with pages that earn traffic.</p>
      <ol>
        <li>Type your full web address into the box. Use the https version of the page you want to test.</li>
        <li>Pick a mode. Single page checks one address. Crawl your entire site follows internal links and tests what it finds.</li>
        <li>Or paste a list of URLs if you already know which pages matter.</li>
        <li>Press Scan and wait for the results table.</li>
        <li>Filter the status column to 4xx. That turns the output into a 404 link checker report.</li>
        <li>Open each flagged row. It shows the website broken link and the page holding it.</li>
        <li>Export the data to CSV.</li>
      </ol>
      <p>If a row shows a 301 or 302 you can test where it lands with this <a href="/tools/redirect-checker">redirect checker</a>. Chains hide there.</p>

      <h3>Single Page or Crawl Your Entire Site</h3>
      <p>Single page mode is quick. Use it after editing a post or a landing page. Crawl mode takes longer because it follows every internal link and requests each URL it finds. Run it on a schedule and not every day.</p>

      <h3>Check a List of URLs</h3>
      <p>Got a spreadsheet of old addresses from a migration? Paste that list in. It's the fastest way to confirm every old URL still lands somewhere sensible.</p>

      <h3>Internal Broken Links and Outgoing Links</h3>
      <p>Internal broken links are fully yours to fix. Outbound links lead to other sites and break when those owners delete or move content. You can't repair someone else's page. Swap in a better source or remove the link.</p>

      <h3>Spot New Broken Links Between Scans</h3>
      <p>Scan again after your fixes and compare. Any row that wasn't there last time is one of the new broken links. A recent edit or an unpublished page usually caused it. Deleted products and retired offers create broken pages more than anything else.</p>

      <h3>Export Data to CSV</h3>
      <p>An export keeps a record you can sort in a spreadsheet. Keep four columns. Broken URL and source page and status code and anchor text. Add a fifth for the fix you chose. That sheet becomes the working list for your developer or your content team.</p>
    </section>

    <section>
      <h2>How to Fix Broken Links: Redirect It or Update It or Remove It</h2>
      <p>Fix a broken link by restoring the page or redirecting the old URL to a close match or updating the link or removing it. Pick based on the page's value. If backlinks or traffic exist then redirect or restore. If nothing points there then remove the link.</p>
      <table>
        <thead>
          <tr><th>Situation</th><th>Best fix</th><th>Mistake to avoid</th></tr>
        </thead>
        <tbody>
          <tr><td>Page deleted by accident</td><td>Restore it</td><td>Redirecting before checking backups</td></tr>
          <tr><td>Page replaced by a newer one</td><td>301 to the new page</td><td>Sending it to the homepage</td></tr>
          <tr><td>Page gone with no match</td><td>Return 410 or 404</td><td>Leaving an empty 200 page</td></tr>
          <tr><td>Typo in your own link</td><td>Correct the href</td><td>Adding a redirect to cover it</td></tr>
          <tr><td>External site is dead</td><td>Swap the source or remove</td><td>Keeping the dead link</td></tr>
        </tbody>
      </table>

      <h3>Redirect Chains and Loops</h3>
      <p>A chain happens when A redirects to B and B redirects to C. Each hop adds delay and gives crawlers more work. Point the first URL straight at the last one. Loops are worse because the request never finishes.</p>

      <h3>Why Mass Redirects to the Homepage Backfire</h3>
      <p>Sending every dead URL to the homepage feels tidy. Google can read that as a soft 404 because the homepage doesn't match what the old page offered. Redirect only when the new page truly covers the same topic.</p>

      <h3>Fix Invalid Hyperlinks</h3>
      <p>Some links break from typos. A missing letter or a space inside a URL or a stray character from copy and paste. Invalid hyperlinks also come from sloppy markup like an unclosed quote around the href value. If you need ready rules for your server use this <a href="/tools/301-redirect-generator">301 redirect generator</a>.</p>

      <h3>Reclaim Backlinks to Dead URLs</h3>
      <p>Use a backlink tool such as Ahrefs to list dead URLs that other sites link to. Redirect each one to its closest live match. Google Search Console also lists URLs Google couldn't find. Export both lists and merge them.</p>

      <h3>Why nofollow Doesn't Repair a Dead Link</h3>
      <p>Adding nofollow to a dead link doesn't fix it. Visitors still hit the error. That attribute only changes how search engines treat the link and that's a separate job.</p>
      <p>One last cleanup step. Remove dead URLs from your XML sitemap after every fix. A sitemap full of 404s tells search engines to keep visiting pages that don't exist.</p>
    </section>

    <section>
      <h2>Link Checking on WordPress and Other CMS Platforms</h2>
      <p>Link checking works the same on any CMS because the scan reads the public HTML. What changes is where you fix things. WordPress links live in posts and widgets and menus. Joomla and Drupal store them in modules and menu items.</p>

      <h3>WordPress Plugin or Online Scan</h3>
      <p>A plugin scans from inside the site so it uses your server resources. Some plugins offer a cloud option that reduces that load. An online scan like this one runs outside your hosting. On a small shared plan that difference can matter.</p>

      <h3>Joomla and Drupal</h3>
      <p>Joomla keeps links in menu items and article text and modules. Drupal adds blocks and taxonomy pages. A scan shows the broken URL but you'll often need to hunt for the menu entry or block that holds it. Check those admin screens first.</p>

      <h3>Broken CSS and Script and Image Files</h3>
      <p>A broken stylesheet URL returns 404 like any other link. The page loads but looks wrong. Scan the full results for file URLs ending in .css or .js or an image type. A developer's fix is usually a small template change.</p>

      <h3>Thin Archive Pages That Act Like 404s</h3>
      <p>Tag and category archives with no posts often return 200 with an empty list. Google may flag those as soft 404s. Fill them or noindex them or return a proper 404. If your theme creates these pages automatically ask your <a href="/service/wordpress-development">WordPress development</a> team to handle empty ones at the template level. The website's theme file is usually where the fix lives.</p>
    </section>

    <section>
      <h2>Dead Link Checker Options: Online Tool vs Chrome Extension vs Crawler</h2>
      <p>Online tools suit quick checks on any public site. A Chrome extension suits spot checks while you browse. Desktop crawlers and command line tools suit big sites and automated audits. WordPress plugins suit owners who want alerts inside the dashboard.</p>
      <table>
        <thead>
          <tr><th>Option</th><th>Best for</th><th>Scale</th><th>Export</th><th>Watch out for</th></tr>
        </thead>
        <tbody>
          <tr><td>Online tool</td><td>Fast checks</td><td>Depends on tool limits</td><td>CSV in Metazivo's tool</td><td>Limits per scan</td></tr>
          <tr><td>Chrome extension</td><td>Page by page review</td><td>One page at a time</td><td>Varies</td><td>Only checks what you visit</td></tr>
          <tr><td>Desktop crawler</td><td>Big audits</td><td>Large sites</td><td>Usually</td><td>Setup time</td></tr>
          <tr><td>WordPress plugin</td><td>Ongoing alerts</td><td>One site</td><td>In dashboard</td><td>Server load</td></tr>
          <tr><td>Command line or npm</td><td>Developers and CI</td><td>Any</td><td>Via scripts</td><td>Needs coding</td></tr>
        </tbody>
      </table>
      <p>Developers often wire a dead link checking tool into a build process so documentation never ships with broken URLs. That's a smart move for docs sites. For most small business sites I'd start with an online scan. Add a plugin only if content changes daily.</p>
    </section>

    <section>
      <h2>Blind Spots in Most 404 Reports: Metazivo's Link Triage Method</h2>
      <p>Most 404 reports list broken URLs but don't rank them. Link triage fixes that by scoring each broken link on backlinks and traffic and link depth. That puts the dead pages that cost you most at the top of the fix list.</p>
      <p>Here's what a plain status report usually misses.</p>
      <ul>
        <li>Soft 404s that return a 200 status</li>
        <li>Redirect chains hidden behind a working final page</li>
        <li>False alarms from 403 and 429 replies</li>
        <li>Links that JavaScript adds after the page loads</li>
        <li>Mailto and tel links and anchors that need different checks</li>
        <li>Dead links with no backlinks or traffic that get the same alarm as ones that do</li>
      </ul>
      <p>The Metazivo Link Triage Score is a simple way to sort your export. Score each broken URL on three questions and add the points.</p>
      <table>
        <thead>
          <tr><th>Factor</th><th>Question</th><th>Score</th></tr>
        </thead>
        <tbody>
          <tr><td>Backlinks</td><td>Do other sites link to the dead URL?</td><td>0 to 2</td></tr>
          <tr><td>Traffic</td><td>Does the source page get steady visits?</td><td>0 to 2</td></tr>
          <tr><td>Depth</td><td>How many clicks from the homepage is the source page?</td><td>0 to 2</td></tr>
        </tbody>
      </table>
      <p>Fix the highest totals first. Our usual process runs in four stages. Scan and sort and fix and recheck. Nothing fancy. It just stops people spending a week on links nobody sees.</p>
    </section>

    <section>
      <h2>Monthly Broken Link Audit Checklist</h2>
      <p>Run a broken link check every month for most sites. Weekly suits large stores or news sites that publish daily. Also run one after every migration or redesign or bulk delete. Catch new errors before search engines or visitors do.</p>
      <ol>
        <li>Scan the full site and export the CSV.</li>
        <li>Filter to 4xx and 5xx and failed rows.</li>
        <li>Score each row with the triage table.</li>
        <li>Fix the top rows first.</li>
        <li>Recheck redirects and remove dead URLs from the sitemap.</li>
        <li>Save the sheet with the date.</li>
      </ol>
      <p>Copy those six steps into a spreadsheet and you've got your own template. While you're in there check how pages link to each other with this <a href="/tools/internal-link-finder">internal link finder</a>. A page with no internal links pointing in is easy to lose after a cleanup.</p>
    </section>

    <section itemscope itemtype="https://schema.org/FAQPage">
      <h2>Frequently Asked Questions</h2>
      ${BROKEN_LINK_CHECKER_FAQS.map(
        (faq) => `<div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
          <h3 itemprop="name">${faq.q}</h3>
          <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
            <p itemprop="text">${faq.a}</p>
          </div>
        </div>`
      ).join("\n")}
    </section>
  </article>
</main>
`;
