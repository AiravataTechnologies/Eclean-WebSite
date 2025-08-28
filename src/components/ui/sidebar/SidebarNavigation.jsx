import { Menu, MenuItem, Sidebar, SubMenu } from "react-pro-sidebar";
import { Link, useLocation } from "react-router-dom";
import navigation from "../../../data/navigation.js";

export default function SidebarNavigation({ toggleSidebar, isOpen }) {
  const path = useLocation();

  return (
    <>
      <div
        className={`offcanvas offcanvas-start ${isOpen ? "show" : ""}`}
        // tabindex="-1"
        style={{ zIndex: 999999, visibility: isOpen ? "visible" : "hidden" }}
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title " id="offcanvasExampleLabel">
            <Link to="/">
              <img
                src="/images/logo/site-logo.png"
                alt="site-logo"
                height={40}
                width={105}
              />
            </Link>
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            onClick={toggleSidebar}
          />
        </div>
        <div className="offcanvas-body">
          <Sidebar>
            <Menu>
              {navigation?.map((item, i) =>
                item.dropdown ? (
                  <SubMenu
                    key={i}
                    label={
                      <span
                        className={
                          item.dropdown.some((dd) => dd.url === path.pathname)
                            ? "ui-active-parent-1"
                            : ""
                        }
                      >
                        {item.name}
                      </span>
                    }
                  >
                    {item.dropdown.map((item2, i2) => (
                      <MenuItem
                        key={i2}
                        component={
                          <Link
                            className={path.pathname === item2.url ? "ui-active-1" : ""}
                            to={item2.url}
                            onClick={toggleSidebar} // Add this line
                          />
                        }
                      >
                        <div>
                          {item2.name}
                        </div>
                      </MenuItem>
                    ))}
                  </SubMenu>
                ) : (
                  <MenuItem
                    key={i}
                    component={
                      <Link
                        className={
                          path.pathname === item.url ? "ui-active-parent-1" : ""
                        }
                        to={item.url}
                        onClick={toggleSidebar} // Add this line
                      />
                    }
                  >
                    <div>
                      {item.name}
                    </div>
                  </MenuItem>
                )
              )}
            </Menu>
          </Sidebar>
          <div className="mobile-menu mobile-menu-unset">
            {/* contact part start */}
            <div className="contact-info">
              <div className="icon-box">
                <i className="flaticon-call" />
              </div>
              <p>
                <Link to="tel:123456789">+65 90147536</Link>
              </p>
            </div>
            {/* contact part end */}
          </div>
        </div>
      </div>
    </>
  );
}