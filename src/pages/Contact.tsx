import LegalPage from "@/components/LegalPage";
import { Link } from "react-router-dom";

const Contact = () => (
  <LegalPage
    title="Contact"
    description="How to reach PDFRobin: email support@pdfrobin.com for questions, bug reports, privacy requests, or feedback."
  >
    <section>
      <h2>Email us</h2>
      <p>
        For questions, bug reports, privacy requests, or feedback, email{" "}
        <a href="mailto:support@pdfrobin.com">support@pdfrobin.com</a>. We usually reply within two business days.
      </p>
      <p>
        Please do not attach confidential documents. If a tool fails on a file, describe the problem (the tool,
        your browser, and what happened) instead of sending the file itself.
      </p>
    </section>
    <section>
      <h2>Privacy and legal</h2>
      <p>
        How files are processed: <Link to="/privacy">Privacy Policy</Link>.
        <br />
        Terms of use: <Link to="/terms">Terms of Service</Link>.
        <br />
        Who we are: <Link to="/about">About Us</Link>.
      </p>
    </section>
  </LegalPage>
);

export default Contact;
