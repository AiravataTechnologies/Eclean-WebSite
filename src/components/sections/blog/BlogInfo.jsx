// import { blogs_2 } from "../../../data/site";
// import BlogCard from "../../ui/cards/BlogCard";
// import Pagination from "../../ui/Pagimation";
// import BlogSidebar from "../../ui/sidebar/BlogSidebar";

// export default function BlogInfo() {
//   return (
//     <section className="blog-page-sec sec-ptb">
//       <div className="container">
//         <div className="row">
//           <div className="col-xl-8">
//             <div className="blog-item-wrapper">
//               {/* blog card part start */}
//               {blogs_2?.map((item, i) => (
//                 <BlogCard key={i} data={item} />
//               ))}
//               {/* blog card part end */}
//             </div>
//             {/* pagination part start */}
//             {/* <Pagination /> */}
//             {/* pagination part end */}
//           </div>
//           <div className="col-xl-4">
//             {/* blog sidebar part start */}
//             <BlogSidebar />
//             {/* blog sidebar part end */}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { useState, useMemo } from "react";
import { blogs_2 } from "../../../data/site";
import BlogCard from "../../ui/cards/BlogCard";
import Pagination from "../../ui/Pagimation";
import BlogSidebar from "../../ui/sidebar/BlogSidebar";

export default function BlogInfo() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter blogs based on search term
  const filteredBlogs = useMemo(() => {
    if (!searchTerm.trim()) {
      return blogs_2;
    }

    return blogs_2?.filter((blog) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        blog.title?.toLowerCase().includes(searchLower) ||
        blog.content?.toLowerCase().includes(searchLower) ||
        blog.description?.toLowerCase().includes(searchLower) ||
        blog.excerpt?.toLowerCase().includes(searchLower) ||
        blog.tags?.some(tag => tag.toLowerCase().includes(searchLower)) ||
        blog.category?.toLowerCase().includes(searchLower)
      );
    });
  }, [searchTerm]);

  // Handle search form submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Search is handled by the useMemo above, so we don't need to do anything here
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <section className="blog-page-sec sec-ptb">
      <div className="container">
        <div className="row">
          {/* Mobile Search Bar - Only visible on mobile */}
          <div className="col-12 d-xl-none mb-2">
            <div className="mobile-search-compact">
              <h4 className="search-title">Search</h4>
              <form onSubmit={handleSearchSubmit}>
                <input
                  type="text"
                  placeholder="Search here..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  autoComplete="off"
                />
                <button type="submit">
                  <img src="/images/blog/icon/tabler_search.svg" alt="icon" />
                </button>
              </form>
            </div>
          </div>

          {/* Main Blog Content */}
          <div className="col-xl-8">
            <div className="blog-item-wrapper">
              {/* Show search results count */}
              {searchTerm && (
                <div className="search-results-info mb-4">
                  <p>Found {filteredBlogs?.length || 0} result(s) for "{searchTerm}"</p>
                </div>
              )}

              {/* blog card part start */}
              {filteredBlogs?.length > 0 ? (
                filteredBlogs.map((item, i) => (
                  <BlogCard key={i} data={item} />
                ))
              ) : (
                <div className="no-results">
                  <p>No blog posts found matching your search criteria.</p>
                </div>
              )}
              {/* blog card part end */}
            </div>

            {/* pagination part start - only show if not searching */}
            {/* {!searchTerm && <Pagination />} */}
            {/* pagination part end */}
          </div>

          {/* Sidebar - Hidden on mobile, visible on desktop */}
          <div className="col-xl-4">
            <div className="blog-sidebar">
              {/* Desktop Search Widget - Only visible on desktop */}
              <div className="sidebar-item blog-sidebar-search d-none d-xl-block">
                <h4 className="stitle">Search</h4>
                <form onSubmit={handleSearchSubmit}>
                  <input
                    type="text"
                    placeholder="Search here..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    autoComplete="off"
                  />
                  <button type="submit">
                    <img src="/images/blog/icon/tabler_search.svg" alt="icon" />
                  </button>
                </form>
              </div>

              {/* Other sidebar content */}
              <BlogSidebar />
            </div>
          </div>
        </div>
      </div>
      
      {/* Additional CSS for better mobile styling */}
      <style>{`
        .mobile-search-compact {
          margin-bottom: 15px;
        }
        
        .mobile-search-compact .search-title {
          margin-bottom: 8px;
          font-size: 16px;
          font-weight: 600;
          color: #333;
        }

        .mobile-search-compact form {
          position: relative;
          display: flex;
          align-items: center;
        }

        .mobile-search-compact input {
          width: 100%;
          padding: 10px 45px 10px 12px;
          border: 1px solid #ddd;
          border-radius: 25px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.3s ease;
          background: white;
        }

        .mobile-search-compact input:focus {
          border-color: #007bff;
        }

        .mobile-search-compact button {
          position: absolute;
          right: 5px;
          background: #007bff;
          border: none;
          padding: 8px 12px;
          border-radius: 20px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .mobile-search-compact button:hover {
          background: #0056b3;
        }

        .mobile-search-compact button img {
          width: 16px;
          height: 16px;
          filter: brightness(0) invert(1);
        }

        /* Responsive adjustments */
        @media (max-width: 1199.98px) {
          .blog-sidebar {
            margin-top: 20px;
          }
        }

        @media (max-width: 767.98px) {
          .mobile-search-wrapper {
            padding: 8px 12px;
            margin-bottom: 3px;
          }
          
          .mobile-search-wrapper .stitle {
            margin-bottom: 6px;
            font-size: 15px;
          }
          
          .mobile-search-wrapper input {
            padding: 8px 40px 8px 10px;
            font-size: 13px;
          }
          
          .search-results-info p {
            font-size: 14px;
            color: #666;
          }
          
          .no-results p {
            text-align: center;
            padding: 40px 20px;
            color: #666;
            font-size: 16px;
          }
        }
      `}</style>
    </section>
  );
}