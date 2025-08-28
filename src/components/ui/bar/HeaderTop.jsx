import { Link } from "react-router-dom";

const headerList = [
  {
    icon: "flaticon-maps-and-flags",
    name: "24 EAN KIAM PL, SINGAPORE 429115",
  },
  {
    icon: "flaticon-gmail-logo",
    name: "info@eclean.live",
    url: "mailto:info@eclean.live",
  },
  {
    icon: "flaticon-call",
    name: "+65 9014 7536",
    url: "tel:+6590147536",
  },
];

export default function HeaderTop() {
  return (
    <div className="main-header-one__top">
      <div className="main-header-one__top-pattern" />
      <div className="main-header-one__top-inner">
        <div className="main-header-one__top-left">
          <div className="header-contact-info">
            <ul>
              {headerList?.map((item, i) => (
                <li key={i}>
                  <div className="icon-box">
                    <i className={item.icon} />
                  </div>
                  {item.url ? (
                    <p>
                      <Link href={item.url}>{item.name}</Link>
                    </p>
                  ) : (
                    <p>{item.name}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}