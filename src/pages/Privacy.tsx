import LegalPage from "@/components/LegalPage";
import { Link } from "react-router-dom";

const Privacy = () => (
  <LegalPage
    title="Privacy Policy"
    description="PDFRobin does not collect customer accounts or keep the files you process. This page explains what does and does not happen when you use the site."
        updated="26 December 2026"
  >
    <section>
      <h2>The short version</h2>
      <p>
        So you're not required to register. We don't treat your documents as customer data. Most of the tools operate in your browser. Only the ones for PDF to Word, Word to PDF, PDF to PowerPoint, PDF to Excel and OCR PDF transfer your file to the conversion service to be worked on. PDFRobin does not retain a copy. We don't trade personal data as we have no customer database of people or files.
      </p>
    </section>
    <section>
      <h2>Who this policy covers</h2>
      <p>
        This policy describes the PDFRobin website (the pages and tools on this domain). It is written for how the product works today. If that changes, we will update this page and the “Last updated” date.
      </p>
    </section>
    <section>
      <h2>Information we do not collect</h2>
      <p>We do not save and collect:</p>
      <ul>
        <li>Names, emails, phone numbers, billing info when using the tools</li>
        <li>User accounts, passwords, user profiles</li>
        <li>PDF, word, excel, powerpoint or image file content for files you open using the tools</li>
        <li>There is no contact form or newsletter signup on this site.</li>
        <li>When you email us, we keep only email address and email content for the purpose of replying and then discard it when it's no longer needed.</li>
        <li>You don't need to give us any personal information to merge, convert, compress, ocr or otherwise use in-browser tools.</li>
      </ul>
    </section>
    <section>
      <h2>Where your files are processed</h2>
      <p>
        When you select a file on a tool, the file is read in browser and is processed in memory (and in temporary objects on your device, if that is what browser requires). You save the download that is generated locally. When you close the tab, all the processing in memory stops. We don't get those files to store/index/use in any model.
      </p>
      <p>
        Five tools are the exception: PDF to Word, Word to PDF, PDF to Excel, PDF to PowerPoint, and OCR PDF. For these, the file is sent to a conversion service, which converts it and returns the result. HTML to PDF also uses this service when you paste a web address instead of uploading a file. The file is used only to produce your download and is deleted after processing. PDFRobin does not store the file or the result.
      </p>
    </section>
    <section>
      <h2>What your browser may store on your device</h2>
      <p>
        Your browser local storage might retain your theme preference (dark or light) on the website. This is not an account based info, which means this will not be sent from your device. You can reset the data by using the website data feature of your browser.
      </p>
    </section>
    <section>
      <h2>Hosting and technical logs</h2>
      <p>
        We use infrastructure that generally captures standard web server information about accessing a web page (eg: ip address, browser user-agent, requested url, etc) when accessing a page. The logs are kept for operation/security of the site. We don't have a PDFRobin customer database. They're not used to track who you are for marketing purposes. They're not tied to the files you're working on within tools. We don't store any files on PDFRobin servers.
      </p>
    </section>
    <section>
      <h2>Cookies, ads, and analytics</h2>
      <p>
        PDFRobin may show advertisements through Google AdSense. Third-party vendors, including Google, use
        cookies to serve ads based on a user’s prior visits to this website or other websites. Google’s use of
        advertising cookies enables it and its partners to serve ads to our users based on their visit to this
        site and/or other sites on the Internet. You may opt out of personalized advertising by visiting{" "}
        <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Ads Settings</a>.
        You can also learn how Google uses data at{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          How Google uses information from sites that use its services
        </a>
        . No other ad network serves ads on PDFRobin. If we add one, we will name it here.
      </p>
      <p>
        We don't have any in-app analytics on which docs you're looking at. We increment a single download for the tool and your country request (as determined by our host provider) whenever you download a result. We do not keep your ip, the file, the file name or anything else which identifies you. We may also set technical cookies required for the site to function as per your browser and your host provider. You can manage cookies in your browser settings. Google has ad settings tools (where available)
      </p>
    </section>
    <section>
      <h2>Affiliate links</h2>
      <p>
        We may have affiliate offers (such as web hosting) displayed. Clicking a link and purchasing may result in a commission to us (without any additional cost to you). All purchases are transacted through our affiliate partner's sites, under their privacy policies.
      </p>
    </section>
    <section>
      <h2>Third parties</h2>
      <p>
        PDF, Office, OCR, etc script libraries are all loaded into the web app for processing in your browser. You'll only share the file with a conversion service for processing with PDF to Word, Word to PDF, PDF to PowerPoint, PDF to Excel and OCR PDF. In the HTML to PDF URL, we'll only use the conversion service to retrieve and display that page. For advertising/affiliate partners, they'll only get what their own scripts/landing pages collect when interacting with those offers (not for documents you process in PDF tools).
      </p>
    </section>
    <section>
      <h2>Children</h2>
      <p>
        The site is a general-purpose utility. We do not knowingly collect personal information from children, and we do not provide features that ask anyone — including children — for personal data.
      </p>
    </section>
    <section>
      <h2>Your choices</h2>
      <p>
        Because we do not hold a customer file about you, there is no PDFRobin account to download or delete. You control the files on your device. You can stop using the site at any time.
      </p>
    </section>
    <section>
      <h2>Changes</h2>
      <p>
        If in the future we are going to start keeping any customer information (e.g. accounts or even file storage on server side) then we will update this policy prior to doing so and specifying what info we are keeping and why. Until then assume this page is correct. There are no customer accounts. There are no document uploads we keep in PDFRobin (and there never will be).
      </p>
    </section>
    <section>
      <h2>Questions</h2>
      <p>
        Email <a href="mailto:support@pdfrobin.com">support@pdfrobin.com</a> or see{" "}
        <Link to="/contact">Contact</Link>. Please do not send confidential documents by email.
      </p>
    </section>
  </LegalPage>
);

export default Privacy;
