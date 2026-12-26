import LegalPage from "@/components/LegalPage";
import { Link } from "react-router-dom";

const Terms = () => (
  <LegalPage
    title="Terms of Service"
    description="These terms govern use of the PDFRobin website and its in-browser tools. By using the site, you agree to them."
    updated="26 December 2026"
  >
    <section>
      <h2>Agreement</h2>
      <p>
        PDFRobin is a free web application that provides PDF and document utilities in your browser. If you
        do not agree with these terms, do not use the site.
      </p>
    </section>
    <section>
      <h2>The service</h2>
      <p>
        Our tools include (convert, merge, split, compress, OCR ...) + other stuff. Most of the document processing tool stuff is done on your device. Not on PDFRobin. We don't have a document storage or user accounts or any hosted-storage type filing system.
      </p>
      <p>
        The quality of the output will vary depending on the input file. Results may be incomplete or incorrect.It's your responsibility to validate the results before using them.
      </p>
    </section>
    <section>
      <h2>Your files and your responsibility</h2>
      <p>
        You retain all of your existing rights for files you process. We are not taking ownership of your documents by you using our tool. Since we aren't treating those files as customer data, we're not able to restore a file that you didn't download..
      </p>
      <p>You agree to use the tools only with content you are allowed to process, and only for lawful purposes. You must not use the site to:</p>
      <ul>
        <li>Violate copyright or other rights</li>
        <li>Commit fraud, or produce documents intended to deceive</li>
        <li>Interfere with the site or attempt to misuse infrastructure</li>
        <li>Upload or process material that is illegal where you use the service</li>
      </ul>
    </section>
    <section>
      <h2>No accounts</h2>
      <p>
        There's nothing to sign up for. If we were to implement accounts, we'd post any additional terms before we offered that feature.
      </p>
    </section>
    <section>
      <h2>Availability</h2>
      <p>
        This site is "as is" and "as available". features might change. break.we don't guarantee uptime. or conversion speed. or any file's success.
      </p>
    </section>
    <section>
      <h2>Intellectual property</h2>
      <p>
        PDFRobin name, site and application original code are copyrighted as appropriate. Other libraries are licensed as they are. You keep your documents.
      </p>
    </section>
    <section>
      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, PDFRobin and its contributors are not liable for indirect, incidental, special, consequential, or punitive damages, or for lost data, lost profits, or business interruption, arising from use of the tools. If a jurisdiction does not allow some limitations, those limitations apply to the maximum extent allowed.
      </p>
      <p>
        Because files are processed on your device and we do not store them, we cannot restore a document you closed without downloading.
      </p>
    </section>
    <section>
      <h2>Advertising and affiliate offers</h2>
      <p>
        You might see some ads (Google AdSense?) and affiliate partner ads (e.g. hosting deals). The ads help to cover the cost of the free tools. If you buy something from our affiliate links, we might get a commission (no additional cost to you). Check each third party site for their terms.
      </p>
    </section>
    <section>
      <h2>Changes</h2>
      <p>
        We can change these terms. When we do, we'll change the "Last updated" date. Your continued use of these terms means that you accept the changes.
      </p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>
        Questions about these terms: <Link to="/contact">Contact</Link>.
      </p>
    </section>
  </LegalPage>
);

export default Terms;
