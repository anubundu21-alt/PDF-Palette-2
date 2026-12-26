import LegalPage from "@/components/LegalPage";

const About = () => (
  <LegalPage
    title="About Us"
    description="PDFRobin is a set of free PDF tools. Most run in your browser. We do not keep the files you process."
  >
    <section>
      <h2>What we build</h2>
      <p>
        PDFRobin is a "handy swiss-knife" for everyday document use-cases. You want to convert Word to PDF, you want to merge several scans, extract some pages, or index scanned pdf. We offer the tools, you get the product. Not a document cloud. Not a filing cabinet. Not a file storage.
      </p>
      <p>
        The tools process most of the files right on your device. Select a file and download. No user accounts. No customer database for the documents you open using the app.
      </p>
    </section>
    <section>
      <h2>Who runs PDFRobin</h2>
      <p>
        PDFRobin is an independent project. It is developed and maintained under the brand name "PDFRobin". We are not an arm of any software company and No subscription and all the tools are free to use without an account.
      </p>
    </section>
    <section>
      <h2>Why we built it</h2>
      <p>
        With most free PDF sites, it does not force you to upload all your files. Or create an account. Or pay to unlock things. We just wanted the common use cases (merge, compress, sign, convert) to be fast, free and private by default, so for the most part these tools operate in your browser and there's no lingering.
      </p>
    </section>
    <section>
      <h2>How we test the tools</h2>
      <p>
        We test our new tools/updates with actual documents - scanned contracts, reports (with many columns), CVs (with sidebars), presentations, spreadsheets and even large books. We compare the results with the source files to validate pages number, pages size, text positioning, images, tables, file size...
      </p>
      <p>
        When a tool is unable to process a file (e.g. password protected or corrupt PDF), it should return a clear error message instead of providing you with a useless file that you can download.
      </p>
      <p>
        If you find that a tool has a mistake with a file, please send it to us at <a href="mailto:support@pdfrobin.com">support@pdfrobin.com</a>. Don't send us a confidential file. Just describe the problem.
      </p>
    </section>
    <section>
      <h2>What we are not</h2>
      <p>
        We are not a document management system. We don't support shared workspaces, or paid storage, or "save to your PDFRobin account" or anything like that. If you want to save a copy, download the result. If you close the tab, it'll lose your work in memory.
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
