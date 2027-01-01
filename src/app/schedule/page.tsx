import { PageHead } from "@/look/ui";
import Script from "next/script";
import { pageMeta } from "../_og/meta";

export const metadata = pageMeta("Pick a time to record");

export default function Schedule() {
  return (
    <main className="page">

      <PageHead page="schedule" kicker="Step 2" title={<>Pick a time to record</>}>
        <p>
          Choose a slot below that works for you, Gautham, and Rahul.
        </p>
      </PageHead>

      {/* NeetoCal inline embed */}
      <div className="embed"><div style={{ width: "100%" }} id="inline-embed-container" /></div>

      <Script id="neetocal-stub" strategy="afterInteractive">
        {`window.neetoCal = window.neetoCal || { embed: function(){(neetoCal.q=neetoCal.q||[]).push(arguments)} };`}
      </Script>
      <Script
        id="neetocal-embed-lib"
        src="https://cdn.neetocal.com/javascript/embed.js"
        strategy="afterInteractive"
      />
      <Script id="neetocal-init" strategy="afterInteractive">
        {`
          neetoCal.embed({
            type: "inline",
            id: "8190a5de-4ad0-480b-8b65-c66c9e36388e",
            organization: "growthtodo",
            elementSelector: "#inline-embed-container",
            styles: "height: 100%; width: 100%;",
            queryParams: { "dynamicHeight": true },
            slug: "shipping-with-ai",
            isSidebarAndCoverImgHidden: "false",
            shouldForwardQueryParams: "false"
          });
        `}
      </Script>

    </main>
  );
}
