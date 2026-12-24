import LegalPage from "@/components/LegalPage";

const About = () => (
  <LegalPage
    title="About Us"
    description="PDFRobin is a set of free PDF tools. Most run in your browser. We do not keep the files you process."
  >
    <section>
      <h2>What we build</h2>
      <p>
        PDFRobin started as a practical toolkit for everyday document work: turning a Word file into a PDF,
        merging a handful of scans, extracting pages, or making a scanned PDF searchable. The product is the
        tools themselves — not a document cloud, not a filing cabinet, and not a place to store your files.
      </p>
      <p>
        Almost every tool processes files on your device. You choose a file, the browser does the work, and you
        download the result. We do not operate user accounts, and we do not keep a customer database of the
        documents you open in the app.
      </p>
    </section>
    <section>
      <h2>Who runs PDFRobin</h2>
      <p>
        PDFRobin is an independent project, built and maintained under the PDFRobin name. We are not part of a
        larger software company, and the site is supported by advertising and partner offers rather than subscriptions, so every tool
        stays free to use without an account.
      </p>
    </section>
    <section>
      <h2>Why we built it</h2>
      <p>
        Most free PDF websites ask you to upload every file, create an account, or pay to remove limits. We
        wanted the everyday jobs (merging, compressing, signing, converting) to be quick, free, and private
        by default, so most tools do their work inside your browser and nothing is kept afterwards.
      </p>
    </section>
    <section>
      <h2>How we test the tools</h2>
      <p>
        Before a tool or a change goes live, we run it on real documents: scanned contracts, multi-column
        reports, CVs with sidebars, slide decks, spreadsheets, and long books. We then check the result
        against the original rather than judging it by eye: the page count and page sizes, where each line
        of text sits on the page, whether images and tables came through, and how much the file size changed.
        When a tool cannot handle a file, such as an encrypted or damaged PDF, it should say so clearly
        instead of returning a broken download.
      </p>
      <p>
        If you find a file that a tool gets wrong, tell us at{" "}
        <a href="mailto:support@pdfrobin.com">support@pdfrobin.com</a>. Describe the problem rather than
        sending a confidential document.
      </p>
    </section>
    <section>
      <h2>What we are not</h2>
      <p>
        We are not a document management platform. We do not offer shared workspaces, billed storage, or
        “save to your PDFRobin account.” If you need a copy of a result, download it. Closing the tab
        discards in-memory work.
      </p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>
        Questions or feedback: <a href="mailto:support@pdfrobin.com">support@pdfrobin.com</a>.
      </p>
    </section>
  </LegalPage>
);

export default About;
