import { Link } from "react-router-dom";

export default function GetTouch() {
  return (
    <div className="sec-content">
      <h2 className="sec-title">Get In Touch</h2>
      <p>
        These are the phrases we stay via way of means of in the whole lotwe do.
        Each brand we build, and we create.
      </p>
      <div className="get-in-touch">
        {/* project-qinfo */}
        <div className="qinfo-item">
          {/* qinfo-item-1 */}
          <div className="qinfo-icon">
            <i className="flaticon-maps-and-flags" />
          </div>
          <div className="qinfo-box">
            <h5>Location</h5>
            <Link to="/">24 EAN KIAM PL, SINGAPORE 429115</Link>
          </div>
        </div>
        <div className="qinfo-item">
          {/* qinfo-item-2 */}
          <div className="qinfo-icon">
            <i className="flaticon-call" />
          </div>
          <div className="qinfo-box">
            <h5>Call Now</h5>
            <Link to="tel:+6590147536">+65 9014 7536</Link>
          </div>
        </div>
        <div className="qinfo-item mb-0">
          {/* qinfo-item-3 */}
          <div className="qinfo-icon">
            <i className="flaticon-gmail-logo" />
          </div>
          <div className="qinfo-box">
            <h5>Email Us</h5>
            <Link to="mailto:info@eclean.live">info@eclean.live</Link>
          </div>
        </div>
      </div>
    </div>
  );
}