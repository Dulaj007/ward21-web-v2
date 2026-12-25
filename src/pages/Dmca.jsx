import ReportForm from "../components/ReportForm";

/** Legal texts are only available in English. */
export default function Dmca() {
  return (
    <div lang="en" className="legal">
      <h1 className="heading">DMCA Policy</h1>
      <h2>Use of Game Assets</h2>
      <p>
        All game assets utilized in <strong>WARD 21</strong>, including images, 3D models, audio files, and other related
        content, are used under licenses that permit free use for non-commercial purposes without modification. Assets are
        credited appropriately within the game and on our website.
      </p>
      <h2>Reporting Copyright Infringement</h2>
      <p>
        If you believe any content on this website or within <strong>WARD 21</strong> infringes your copyright, please notify
        us promptly. Upon receiving a valid notification, we will investigate and take appropriate action.
      </p>
      <h2>Submission of DMCA Takedown Notice</h2>
      <p>Please include the following information:</p>
      <ol>
        <li>Description of the copyrighted work</li>
        <li>Description of the infringing material and its location</li>
        <li>Your contact information (address, phone, email)</li>
        <li>Good faith statement</li>
        <li>Accuracy and authority statement</li>
        <li>Physical or electronic signature</li>
      </ol>
      <h2>Processing Your Notice</h2>
      <ul>
        <li>We review the notice for completeness</li>
        <li>We may contact you for verification or evidence</li>
        <li>Confirmed infringements are removed promptly</li>
        <li>The uploader will be notified</li>
      </ul>
      <h2 className="mb-6!">Submit a Takedown Notice</h2>
      <ReportForm path="dmcaReports" description="Your notice" button="Submit the notice" />
    </div>
  );
}
