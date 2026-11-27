import React, { useState } from "react";
import {
  ChevronDown,
  Copy,
  Check,
  Terminal,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ListChecks
} from "lucide-react";
import { BROKEN_LINK_CHECKER_FAQS } from "./brokenLinkCheckerSsrHtml";

interface Props {
  onNavigateTool: (slug: string) => void;
}

export default function BrokenLinkCheckerArticle({ onNavigateTool }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const handleCopyCurl = () => {
    navigator.clipboard.writeText("curl -I https://metazivo.com/old-page");
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string, toolSlug?: string) => {
    e.preventDefault();
    if (toolSlug) {
      onNavigateTool(toolSlug);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.location.href = path;
    }
  };

  return (
    <div className="space-y-10 text-slate-700 font-sans">
      {/* Opening Intro & Quick Audit Cross-Link */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-5 shadow-xs">
        <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
          A visitor clicks a link on your site and hits a blank error page. They leave. You never hear about it. That&apos;s how most dead links live on a website. Quietly and for months. A free broken link checker finds them fast by requesting every URL and reporting what comes back. Run the tool above first. Then read on to see what the results mean and which fixes matter most.
        </p>
        <div className="p-4 sm:p-5 rounded-2xl bg-orange-50/70 border border-orange-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-slate-800 leading-relaxed">
            Want a wider health check before you start? Try the{" "}
            <a
              href="/tools/seo-audit-checker"
              onClick={(e) => handleInternalLink(e, "/tools/seo-audit-checker", "seo-audit-checker")}
              className="font-bold text-[#FF5722] underline underline-offset-4 hover:text-orange-700 transition-colors"
            >
              free SEO audit checker
            </a>{" "}
            and see where else the site leaks.
          </p>
          <a
            href="/tools/seo-audit-checker"
            onClick={(e) => handleInternalLink(e, "/tools/seo-audit-checker", "seo-audit-checker")}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#FF5722] hover:text-orange-700 shrink-0"
          >
            <span>Open SEO Audit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Section 1: What Is a Link Checker */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          What Is a Link Checker and How Does It Find Broken Pages?
        </h2>
        <div className="space-y-4 text-sm sm:text-base leading-relaxed">
          <p>
            A link checker is a tool that requests each URL on a page and records the status code the server sends back. A working link returns 200. A broken page returns an error like 404. The report shows which links failed and where they sit.
          </p>
          <p>
            A web page is plain text with HTML tags around it. Every link sits inside an anchor tag with an address attached. The checker reads each address and sends a request to it. Then it logs the reply. That&apos;s the whole trick.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            How a Crawler or Spider Tool Reads Your Hyperlinks
          </h3>
          <p className="text-sm sm:text-base leading-relaxed">
            People call these programs crawlers or spider tools. Same job either way. They follow links from page to page and record what they find. Some only test the links on the page you give them. Others follow every internal link and map the whole site.
          </p>
          <p className="text-sm sm:text-base leading-relaxed">
            A hyperlink isn&apos;t just blue underlined text. Images use links too. So do stylesheets and scripts. A common audit find is a missing CSS file that wrecked a page layout for weeks while every visible link worked fine.
          </p>
        </div>

        <div className="space-y-4 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            Validators and Link Finders and Single URL Tools
          </h3>
          <p className="text-sm sm:text-base leading-relaxed">
            These names get mixed up all the time. They aren&apos;t the same thing.
          </p>

          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-mono text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Tool type</th>
                  <th className="px-4 py-3">What it does</th>
                  <th className="px-4 py-3">Best use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Link checker</td>
                  <td className="px-4 py-3">Tests if each link works</td>
                  <td className="px-4 py-3">Finding dead links</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Validator</td>
                  <td className="px-4 py-3">Tests code against rules</td>
                  <td className="px-4 py-3">Fixing HTML errors</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Link finder</td>
                  <td className="px-4 py-3">Lists links on a page</td>
                  <td className="px-4 py-3">Mapping what exists</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">URL checker tool</td>
                  <td className="px-4 py-3">Tests one address</td>
                  <td className="px-4 py-3">Quick spot check</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base leading-relaxed">
            Metazivo&apos;s tool works as a free link checker and sits easily inside a wider SEO tool kit. Treat any link checking tool as a smoke alarm. It tells you where the fire is and doesn&apos;t put it out.
          </p>
        </div>
      </section>

      {/* Section 2: What Do 404 Errors and 4xx Response Codes Mean? */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          What Do 404 Errors and 4xx Response Codes Mean?
        </h2>
        <div className="space-y-4 text-sm sm:text-base leading-relaxed">
          <p>
            A 404 error means the server can&apos;t find the URL someone asked for. It belongs to the 4xx family of response codes which all signal a problem with the request. Other codes mean different things. A 301 is a redirect and a 500 is a server fault.
          </p>
          <p>
            Status codes look like noise until you sort them. Here&apos;s the short version.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-mono text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Meaning</th>
                <th className="px-4 py-3">Real problem?</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { code: "200", meaning: "Page works", problem: "No", action: "None", tone: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                { code: "301", meaning: "Moved for good", problem: "Only in long chains", action: "Update link to final URL", tone: "text-amber-700 bg-amber-50 border-amber-200" },
                { code: "302", meaning: "Moved for now", problem: "Sometimes", action: "Check it's meant to be temporary", tone: "text-amber-700 bg-amber-50 border-amber-200" },
                { code: "404", meaning: "Not found", problem: "Yes if linked", action: "Restore or redirect or remove", tone: "text-red-700 bg-red-50 border-red-200" },
                { code: "410", meaning: "Gone on purpose", problem: "No", action: "Remove links to it", tone: "text-slate-700 bg-slate-100 border-slate-200" },
                { code: "403", meaning: "Access blocked", problem: "Maybe", action: "Test in a browser", tone: "text-orange-700 bg-orange-50 border-orange-200" },
                { code: "429", meaning: "Too many requests", problem: "Usually a false alarm", action: "Rescan slower", tone: "text-orange-700 bg-orange-50 border-orange-200" },
                { code: "5xx", meaning: "Server fault", problem: "Yes", action: "Check hosting", tone: "text-purple-700 bg-purple-50 border-purple-200" },
                { code: "Timeout", meaning: "No reply", problem: "Maybe", action: "Retry later", tone: "text-slate-700 bg-slate-100 border-slate-200" }
              ].map((row) => (
                <tr key={row.code} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs border ${row.tone}`}>
                      {row.code}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">{row.meaning}</td>
                  <td className="px-4 py-3">{row.problem}</td>
                  <td className="px-4 py-3">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-base leading-relaxed">
          Two codes cause most of the confusion. A 403 or a 429 often means the server didn&apos;t like the checker and nothing is actually broken. More on that later.
        </p>

        <div className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">What a Soft 404 Is</h3>
          <p className="text-sm sm:text-base leading-relaxed">
            A soft 404 is a page that says not found to visitors but sends a 200 status to search engines. Google treats it as an error anyway and it still burns crawl budget. Fix it by returning a real 404 or 410 or by redirecting to a close match.
          </p>
          <p className="text-sm sm:text-base leading-relaxed">
            Google&apos;s own documentation says a custom 404 page made for visitors must still return a real 404 status. Plenty of sites miss that. The page looks right and the header says everything&apos;s fine.
          </p>
          <p className="text-sm sm:text-base leading-relaxed">
            Google has also said soft 404s eat crawl budget even with a 200 status. In WordPress they often come from empty category and tag archives. The page loads with no posts on it. Search engines see a thin page and flag it.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">DNS and Server Website Errors</h3>
          <p className="text-sm sm:text-base leading-relaxed">
            A dead domain or a failed DNS lookup is a different kind of website error. No status code comes back at all. Checkers usually label these as failed or unreachable. Outgoing links to expired domains show up here a lot.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">A Quick 404 Error Checker Test</h3>
          <p className="text-sm sm:text-base leading-relaxed">
            Want to test one URL without any tool? Open a terminal and run this.
          </p>

          <div className="bg-slate-950 text-slate-100 rounded-2xl p-4 sm:p-5 border border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 overflow-x-auto">
              <Terminal className="w-4 h-4 text-[#FF5722] shrink-0" />
              <pre className="text-xs sm:text-sm font-mono text-orange-300 m-0">
                <code>curl -I https://metazivo.com/old-page</code>
              </pre>
            </div>
            <button
              onClick={handleCopyCurl}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono font-semibold text-white transition-colors shrink-0 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedCurl ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <p className="text-sm sm:text-base leading-relaxed">
            Read the first line of the reply. If it says 404 the page is missing. If it says 200 but the page looks empty you&apos;ve found a soft 404.
          </p>
        </div>
      </section>

      {/* Section 3: Do Broken Links Hurt SEO and Search Rankings? */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Do Broken Links Hurt SEO and Search Rankings?
        </h2>
        <p className="text-sm sm:text-base leading-relaxed">
          Broken links don&apos;t trigger a direct Google penalty. They hurt SEO in quieter ways. They waste crawling time and kill link value from backlinks that point to dead pages. They also push visitors away. Fix the ones tied to rankings and traffic first.
        </p>

        <div className="space-y-3">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">When a 404 Costs You Rankings</h3>
          <p className="text-sm sm:text-base leading-relaxed">
            A 404 on a page nobody links to costs you nothing. Trouble starts when other sites link to a URL you deleted. Those links point at nothing so their value goes nowhere. A 301 redirect to a close match sends that value to a live page.
          </p>
          <p className="text-sm sm:text-base leading-relaxed">
            Search engines also keep requesting dead URLs for a while. That&apos;s crawl time spent on nothing instead of your new pages. Plenty of search engine optimization checklists list broken links as step one. It&apos;s a fair place to start because the fixes are small and clear.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">The User Experience Cost</h3>
          <p className="text-sm sm:text-base leading-relaxed">
            Visitors don&apos;t read status codes. They just see a dead end. A broken download button on a service page costs real enquiries. That usability damage shows up as people leaving and not as a ranking drop. So it&apos;s easy to miss in reports.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">Which Pages to Fix First</h3>
          <p className="text-sm sm:text-base leading-relaxed">
            Not every dead link deserves the same urgency. This is the order I&apos;d use.
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Dead URLs that other sites link to",
              "Broken links on pages that get steady traffic",
              "Links on pages built around your keyword research targets",
              "Everything else in the batch"
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/70 text-sm text-slate-800"
              >
                <span className="w-6 h-6 rounded-lg bg-orange-100 text-[#FF5722] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="leading-relaxed font-medium">{item}</span>
              </li>
            ))}
          </ol>
          <p className="text-sm sm:text-base leading-relaxed">
            Most on page fixes take minutes. Pair them with other quick SEO tasks like checking titles and sitemap entries in the same sitting.
          </p>
        </div>
      </section>

      {/* Section 4: How to Find Broken Links on Your Website Step by Step */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          How to Find Broken Links on Your Website Step by Step
        </h2>
        <p className="text-sm sm:text-base leading-relaxed">
          To find broken links on a website paste the URL into the checker and pick single page or full crawl. Run the scan and filter the results for 4xx codes. Then export the list and fix each URL. Start with pages that earn traffic.
        </p>

        <ol className="space-y-2.5">
          {[
            "Type your full web address into the box. Use the https version of the page you want to test.",
            "Pick a mode. Single page checks one address. Crawl your entire site follows internal links and tests what it finds.",
            "Or paste a list of URLs if you already know which pages matter.",
            "Press Scan and wait for the results table.",
            "Filter the status column to 4xx. That turns the output into a 404 link checker report.",
            "Open each flagged row. It shows the website broken link and the page holding it.",
            "Export the data to CSV."
          ].map((step, idx) => (
            <li key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60 text-sm text-slate-800">
              <span className="w-6 h-6 rounded-lg bg-[#FF5722] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>

        <p className="text-sm sm:text-base leading-relaxed">
          If a row shows a 301 or 302 you can test where it lands with this{" "}
          <a
            href="/tools/redirect-checker"
            onClick={(e) => handleInternalLink(e, "/tools/redirect-checker", "redirect-checker")}
            className="font-bold text-[#FF5722] underline underline-offset-4 hover:text-orange-700 transition-colors"
          >
            redirect checker
          </a>
          . Chains hide there.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Single Page or Crawl Your Entire Site</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Single page mode is quick. Use it after editing a post or a landing page. Crawl mode takes longer because it follows every internal link and requests each URL it finds. Run it on a schedule and not every day.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Check a List of URLs</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Got a spreadsheet of old addresses from a migration? Paste that list in. It&apos;s the fastest way to confirm every old URL still lands somewhere sensible.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Internal Broken Links and Outgoing Links</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Internal broken links are fully yours to fix. Outbound links lead to other sites and break when those owners delete or move content. You can&apos;t repair someone else&apos;s page. Swap in a better source or remove the link.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Spot New Broken Links Between Scans</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Scan again after your fixes and compare. Any row that wasn&apos;t there last time is one of the new broken links. A recent edit or an unpublished page usually caused it. Deleted products and retired offers create broken pages more than anything else.
            </p>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">Export Data to CSV</h3>
          <p className="text-sm sm:text-base leading-relaxed">
            An export keeps a record you can sort in a spreadsheet. Keep four columns. Broken URL and source page and status code and anchor text. Add a fifth for the fix you chose. That sheet becomes the working list for your developer or your content team.
          </p>
        </div>
      </section>

      {/* Section 5: How to Fix Broken Links */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          How to Fix Broken Links: Redirect It or Update It or Remove It
        </h2>
        <p className="text-sm sm:text-base leading-relaxed">
          Fix a broken link by restoring the page or redirecting the old URL to a close match or updating the link or removing it. Pick based on the page&apos;s value. If backlinks or traffic exist then redirect or restore. If nothing points there then remove the link.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-mono text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Situation</th>
                <th className="px-4 py-3">Best fix</th>
                <th className="px-4 py-3">Mistake to avoid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { sit: "Page deleted by accident", fix: "Restore it", avoid: "Redirecting before checking backups" },
                { sit: "Page replaced by a newer one", fix: "301 to the new page", avoid: "Sending it to the homepage" },
                { sit: "Page gone with no match", fix: "Return 410 or 404", avoid: "Leaving an empty 200 page" },
                { sit: "Typo in your own link", fix: "Correct the href", avoid: "Adding a redirect to cover it" },
                { sit: "External site is dead", fix: "Swap the source or remove", avoid: "Keeping the dead link" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.sit}</td>
                  <td className="px-4 py-3 text-emerald-700 font-medium">{row.fix}</td>
                  <td className="px-4 py-3 text-rose-700">{row.avoid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Redirect Chains and Loops</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              A chain happens when A redirects to B and B redirects to C. Each hop adds delay and gives crawlers more work. Point the first URL straight at the last one. Loops are worse because the request never finishes.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Why Mass Redirects to the Homepage Backfire</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Sending every dead URL to the homepage feels tidy. Google can read that as a soft 404 because the homepage doesn&apos;t match what the old page offered. Redirect only when the new page truly covers the same topic.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Fix Invalid Hyperlinks</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Some links break from typos. A missing letter or a space inside a URL or a stray character from copy and paste. Invalid hyperlinks also come from sloppy markup like an unclosed quote around the href value. If you need ready rules for your server use this{" "}
              <a
                href="/tools/301-redirect-generator"
                onClick={(e) => handleInternalLink(e, "/tools/301-redirect-generator", "301-redirect-generator")}
                className="font-bold text-[#FF5722] underline underline-offset-4 hover:text-orange-700 transition-colors"
              >
                301 redirect generator
              </a>
              .
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Reclaim Backlinks to Dead URLs</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Use a backlink tool such as Ahrefs to list dead URLs that other sites link to. Redirect each one to its closest live match. Google Search Console also lists URLs Google couldn&apos;t find. Export both lists and merge them.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">Why nofollow Doesn&apos;t Repair a Dead Link</h3>
            <p className="text-sm sm:text-base leading-relaxed">
              Adding nofollow to a dead link doesn&apos;t fix it. Visitors still hit the error. That attribute only changes how search engines treat the link and that&apos;s a separate job.
            </p>
            <p className="text-sm sm:text-base leading-relaxed">
              One last cleanup step. Remove dead URLs from your XML sitemap after every fix. A sitemap full of 404s tells search engines to keep visiting pages that don&apos;t exist.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Link Checking on WordPress and Other CMS Platforms */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Link Checking on WordPress and Other CMS Platforms
        </h2>
        <p className="text-sm sm:text-base leading-relaxed">
          Link checking works the same on any CMS because the scan reads the public HTML. What changes is where you fix things. WordPress links live in posts and widgets and menus. Joomla and Drupal store them in modules and menu items.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">WordPress Plugin or Online Scan</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              A plugin scans from inside the site so it uses your server resources. Some plugins offer a cloud option that reduces that load. An online scan like this one runs outside your hosting. On a small shared plan that difference can matter.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Joomla and Drupal</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Joomla keeps links in menu items and article text and modules. Drupal adds blocks and taxonomy pages. A scan shows the broken URL but you&apos;ll often need to hunt for the menu entry or block that holds it. Check those admin screens first.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Broken CSS and Script and Image Files</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              A broken stylesheet URL returns 404 like any other link. The page loads but looks wrong. Scan the full results for file URLs ending in .css or .js or an image type. A developer&apos;s fix is usually a small template change.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 space-y-2">
            <h3 className="text-base font-bold text-slate-900">Thin Archive Pages That Act Like 404s</h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Tag and category archives with no posts often return 200 with an empty list. Google may flag those as soft 404s. Fill them or noindex them or return a proper 404. If your theme creates these pages automatically ask your{" "}
              <a
                href="/service/wordpress-development"
                onClick={(e) => handleInternalLink(e, "/service/wordpress-development")}
                className="font-bold text-[#FF5722] underline underline-offset-4 hover:text-orange-700 transition-colors"
              >
                WordPress development
              </a>{" "}
              team to handle empty ones at the template level. The website&apos;s theme file is usually where the fix lives.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7: Dead Link Checker Options Comparison */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
          Dead Link Checker Options: Online Tool vs Chrome Extension vs Crawler
        </h2>
        <p className="text-sm sm:text-base leading-relaxed">
          Online tools suit quick checks on any public site. A Chrome extension suits spot checks while you browse. Desktop crawlers and command line tools suit big sites and automated audits. WordPress plugins suit owners who want alerts inside the dashboard.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-mono text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Option</th>
                <th className="px-4 py-3">Best for</th>
                <th className="px-4 py-3">Scale</th>
                <th className="px-4 py-3">Export</th>
                <th className="px-4 py-3">Watch out for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { opt: "Online tool", best: "Fast checks", scale: "Depends on tool limits", exp: "CSV in Metazivo's tool", watch: "Limits per scan" },
                { opt: "Chrome extension", best: "Page by page review", scale: "One page at a time", exp: "Varies", watch: "Only checks what you visit" },
                { opt: "Desktop crawler", best: "Big audits", scale: "Large sites", exp: "Usually", watch: "Setup time" },
                { opt: "WordPress plugin", best: "Ongoing alerts", scale: "One site", exp: "In dashboard", watch: "Server load" },
                { opt: "Command line or npm", best: "Developers and CI", scale: "Any", exp: "Via scripts", watch: "Needs coding" }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.opt}</td>
                  <td className="px-4 py-3">{row.best}</td>
                  <td className="px-4 py-3">{row.scale}</td>
                  <td className="px-4 py-3">{row.exp}</td>
                  <td className="px-4 py-3 text-slate-600">{row.watch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-base leading-relaxed">
          Developers often wire a dead link checking tool into a build process so documentation never ships with broken URLs. That&apos;s a smart move for docs sites. For most small business sites I&apos;d start with an online scan. Add a plugin only if content changes daily.
        </p>
      </section>

      {/* Section 8: Blind Spots in Most 404 Reports: Metazivo's Link Triage Method */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-neutral-950 text-white rounded-3xl p-6 sm:p-10 space-y-6 shadow-xl">
        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange-400">
            <AlertCircle className="w-4 h-4" />
            <span>Metazivo Link Triage Method</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Blind Spots in Most 404 Reports: Metazivo&apos;s Link Triage Method
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Most 404 reports list broken URLs but don&apos;t rank them. Link triage fixes that by scoring each broken link on backlinks and traffic and link depth. That puts the dead pages that cost you most at the top of the fix list.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-200">
            Here&apos;s what a plain status report usually misses.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
            {[
              "Soft 404s that return a 200 status",
              "Redirect chains hidden behind a working final page",
              "False alarms from 403 and 429 replies",
              "Links that JavaScript adds after the page loads",
              "Mailto and tel links and anchors that need different checks",
              "Dead links with no backlinks or traffic that get the same alarm as ones that do"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722] mt-2 shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 pt-2">
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            The Metazivo Link Triage Score is a simple way to sort your export. Score each broken URL on three questions and add the points.
          </p>

          <div className="overflow-x-auto border border-white/15 rounded-2xl bg-white/5">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/10 text-orange-300 font-mono text-xs uppercase tracking-wider border-b border-white/15">
                <tr>
                  <th className="px-4 py-3">Factor</th>
                  <th className="px-4 py-3">Question</th>
                  <th className="px-4 py-3">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                <tr>
                  <td className="px-4 py-3 font-bold text-white">Backlinks</td>
                  <td className="px-4 py-3">Do other sites link to the dead URL?</td>
                  <td className="px-4 py-3 font-mono font-bold text-orange-400">0 to 2</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-white">Traffic</td>
                  <td className="px-4 py-3">Does the source page get steady visits?</td>
                  <td className="px-4 py-3 font-mono font-bold text-orange-400">0 to 2</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-white">Depth</td>
                  <td className="px-4 py-3">How many clicks from the homepage is the source page?</td>
                  <td className="px-4 py-3 font-mono font-bold text-orange-400">0 to 2</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Fix the highest totals first. Our usual process runs in four stages. Scan and sort and fix and recheck. Nothing fancy. It just stops people spending a week on links nobody sees.
          </p>
        </div>
      </section>

      {/* Section 9: Monthly Broken Link Audit Checklist */}
      <section className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#FF5722]">
            <ListChecks className="w-4 h-4" />
            <span>Recurring Routine</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            Monthly Broken Link Audit Checklist
          </h2>
        </div>

        <p className="text-sm sm:text-base leading-relaxed">
          Run a broken link check every month for most sites. Weekly suits large stores or news sites that publish daily. Also run one after every migration or redesign or bulk delete. Catch new errors before search engines or visitors do.
        </p>

        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            "Scan the full site and export the CSV.",
            "Filter to 4xx and 5xx and failed rows.",
            "Score each row with the triage table.",
            "Fix the top rows first.",
            "Recheck redirects and remove dead URLs from the sitemap.",
            "Save the sheet with the date."
          ].map((step, idx) => (
            <li key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/70 text-sm text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed font-medium">{step}</span>
            </li>
          ))}
        </ol>

        <p className="text-sm sm:text-base leading-relaxed">
          Copy those six steps into a spreadsheet and you&apos;ve got your own template. While you&apos;re in there check how pages link to each other with this{" "}
          <a
            href="/tools/internal-link-finder"
            onClick={(e) => handleInternalLink(e, "/tools/internal-link-finder", "internal-link-finder")}
            className="font-bold text-[#FF5722] underline underline-offset-4 hover:text-orange-700 transition-colors"
          >
            internal link finder
          </a>
          . A page with no internal links pointing in is easy to lose after a cleanup.
        </p>
      </section>

      {/* Section 10: Frequently Asked Questions (All 10 exact Q&As) */}
      <section itemScope itemType="https://schema.org/FAQPage" className="space-y-6">
        <div className="space-y-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-mono font-bold text-[#FF5722] uppercase tracking-widest">
              Questions &amp; Answers
            </span>
            <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
              {BROKEN_LINK_CHECKER_FAQS.length} FAQs
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {BROKEN_LINK_CHECKER_FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                className="border border-slate-200/80 rounded-2xl overflow-hidden bg-white shadow-xs transition-all hover:border-slate-300"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-[#FF5722] transition-colors cursor-pointer"
                >
                  <span itemProp="name" className="leading-snug">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180 text-[#FF5722]" : ""
                    }`}
                  />
                </button>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                  className={`px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  <p itemProp="text">{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
