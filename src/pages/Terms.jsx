import { Link } from "react-router-dom";
import { useText } from "../lib/useText";

/** Legal texts are only available in English. */
export default function Terms() {
  const { to } = useText();
  return (
    <div lang="en" className="legal">
      <h1 className="heading">Terms and Conditions</h1>
      <h2>1. Introduction</h2>
      <p>
        Welcome to the official website for <strong>“Ward 21”</strong> (the “Website”). This platform is dedicated solely to
        promoting “Ward 21,” a free-to-download and free-to-play indie first-person shooter horror game developed using the
        Unity game engine.
      </p>
      <h2>2. Acceptance of Terms</h2>
      <p>
        By accessing or using this Website, you confirm that you have read, understood, and agree to be bound by these Terms
        and Conditions. If you do not agree, please discontinue use immediately.
      </p>
      <h2>3. Website Content Disclaimer</h2>
      <p>
        All images, videos, audio files, and related content are derived from “Ward 21.” Unauthorized sale, distribution, or
        commercial exploitation without written permission is strictly prohibited.
      </p>
      <h2>4. Downloading and Use of Game Setup</h2>
      <p>By downloading “Ward 21” from this Website, you agree to:</p>
      <ul>
        <li>Not modify, rebrand, or alter game files</li>
        <li>Not sell or commercially distribute the game</li>
      </ul>
      <h2>5. “Ward 21” Game Terms and Services</h2>
      <p>
        “Ward 21” is a completely free indie FPS horror game. No user data is collected. All progress is stored locally on
        your device.
      </p>
      <ul>
        <li>Game data is saved locally</li>
        <li>No file modification or decompilation</li>
        <li>No resale or redistribution</li>
      </ul>
      <h2>6. Intellectual Property Rights</h2>
      <h3>Game Functionality</h3>
      <p>All core mechanics and code are the exclusive property of the “Ward 21” development team.</p>
      <h3>Game Assets</h3>
      <p>
        Assets used in “Ward 21” are licensed for non-commercial use. Use outside the game requires permission from the
        original creators. A full credit list is available on the{" "}
        <Link to={to("/credits")} className="link">
          Credits page
        </Link>
        .
      </p>
      <h2>7. Limitation of Liability</h2>
      <ul>
        <li>The game is provided “as is”</li>
        <li>No guarantee of error-free operation</li>
        <li>No liability for damages or data loss</li>
      </ul>
      <h2>8. Privacy Policy</h2>
      <h3>Website Privacy</h3>
      <p>
        We collect names for comments, and names and emails for bug reports and download tracking. Comments are public. Email
        addresses are never shown on the Website or shared with third parties. The trailer is loaded from YouTube when you
        press play.
      </p>
      <h3>Game Privacy</h3>
      <p>“Ward 21” collects no personal data. All game data remains on your device.</p>
      <h2>9. Changes to Terms</h2>
      <p>
        These Terms may be updated at any time. Continued use of the Website or game implies acceptance of the updated terms.
      </p>
      <h2>10. Contact Information</h2>
      <p>
        For questions regarding these Terms:{" "}
        <a href="mailto:agydulaj@gmail.com" className="link">
          agydulaj@gmail.com
        </a>
      </p>
    </div>
  );
}
