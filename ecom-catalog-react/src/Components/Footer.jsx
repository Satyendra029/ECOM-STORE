// // Components/Footer.jsx
// import React from 'react';
// import './Footer.css';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-container">
//         <div className="footer-section">
//           <h4>About Us</h4>
//           <p>We provide the best products at unbeatable prices.</p>
//         </div>
//         <div className="footer-section">
//           <h4>Quick Links</h4>
//           <ul>
//             <li><a href="/">Home</a></li>
//             <li><a href="/products">Products</a></li>
//             <li><a href="/contact">Contact</a></li>
//             <li><a href="/about">About</a></li>
//           </ul>
//         </div>
//         <div className="footer-section">
//           <h4>Follow Us</h4>
//           <div className="social-icons">
//             <a href="#"><i className="fab fa-facebook-f"></i></a>
//             <a href="#"><i className="fab fa-twitter"></i></a>
//             <a href="#"><i className="fab fa-instagram"></i></a>
//             <a href="#"><i className="fab fa-linkedin-in"></i></a>
//           </div>
//         </div>
//       </div>
//       <div className="footer-bottom">
//         &copy; {new Date().getFullYear()} YourCompany. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;




import { useState } from "react";

const styles = {
  footer: {
    fontFamily: "'DM Sans', sans-serif",
    backgroundColor: "#1f2937",
    borderTop: "1px solid #e5e7eb",
    padding: "3rem 2rem 1.5rem",
    color: "#111827",
    boxSizing: "border-box",
    width: "100%",
  },
  footerTop: {
    display: "grid",
    gridTemplateColumns: "1.4fr repeat(3, 1fr)",
    gap: "2rem",
    marginBottom: "2.5rem",
  },
  brandName: {
    fontFamily: "'Georgia', serif",
    fontSize: "22px",
    letterSpacing: "-0.5px",
    margin: "0 0 10px",
    color: "#991b1b",
    fontWeight: "normal",
  },
  brandTagline: {
    fontSize: "13px",
    color: "#6b7280",
    lineHeight: "1.6",
    margin: "0 0 18px",
    maxWidth: "220px",
  },
  socialRow: {
    display: "flex",
    gap: "10px",
  },
  socialBtn: {
    width: "34px",
    height: "34px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    backgroundColor: "#f9fafb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    textDecoration: "none",
    transition: "border-color 0.15s",
  },
  colHeading: {
    fontSize: "11px",
    fontWeight: "500",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#9ca3af",
    margin: "0 0 14px",
  },
  linkList: {
    listStyle: "none",
    margin: "0",
    padding: "0",
  },
  linkItem: {
    marginBottom: "9px",
  },
  link: {
    fontSize: "13.5px",
    color: "#6b7280",
    textDecoration: "none",
    transition: "color 0.15s",
  },
  newsletterSection: {
    borderTop: "1px solid #f3f4f6",
    borderBottom: "1px solid #f3f4f6",
    padding: "1.75rem 0",
    marginBottom: "1.75rem",
    display: "flex",
    alignItems: "center",
    gap: "2rem",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  newsletterHeading: {
    fontSize: "15px",
    fontWeight: "500",
    margin: "0 0 4px",
    color: "#111827",
  },
  newsletterSubtext: {
    fontSize: "12.5px",
    color: "#6b7280",
    margin: "0",
  },
  newsletterForm: {
    display: "flex",
    gap: "8px",
    flexShrink: "0",
    flexWrap: "wrap",
  },
  emailInput: {
    padding: "0 14px",
    height: "36px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    backgroundColor: "#f9fafb",
    fontSize: "13px",
    color: "#111827",
    width: "220px",
    outline: "none",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },
  subscribeBtn: {
    height: "36px",
    padding: "0 18px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    fontSize: "13px",
    fontWeight: "500",
    color: "#111827",
    cursor: "pointer",
    fontFamily: "inherit",
    whiteSpace: "nowrap",
    transition: "background-color 0.15s",
  },
  trustBar: {
    display: "flex",
    gap: "1.5rem",
    marginBottom: "1.75rem",
    flexWrap: "wrap",
  },
  trustItem: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    fontSize: "12.5px",
    color: "#6b7280",
  },
  footerBottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "1rem",
  },
  copyright: {
    fontSize: "12px",
    color: "#9ca3af",
    margin: "0",
  },
  paymentIcons: {
    display: "flex",
    gap: "6px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  payPill: {
    border: "1px solid #e5e7eb",
    borderRadius: "4px",
    padding: "3px 8px",
    fontSize: "10px",
    fontWeight: "500",
    color: "#9ca3af",
    backgroundColor: "#f9fafb",
    letterSpacing: "0.03em",
  },
  bottomLinks: {
    display: "flex",
    gap: "1.25rem",
    flexWrap: "wrap",
  },
  bottomLink: {
    fontSize: "12px",
    color: "#9ca3af",
    textDecoration: "none",
    transition: "color 0.15s",
  },
};

const SocialIcon = ({ label, path }) => (
  <a href="#" aria-label={label} style={styles.socialBtn}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#6b7280">
      <path d={path} />
    </svg>
  </a>
);

const SOCIAL_ICONS = [
  {
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "Facebook",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "Twitter / X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "YouTube",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

const SHOP_LINKS = ["New Arrivals", "Best Sellers", "Sale", "Gift Cards", "Collections", "Bundles"];
const CARE_LINKS = ["Track My Order", "Returns & Exchanges", "Shipping Policy", "Size Guide", "FAQ", "Contact Us"];
const COMPANY_LINKS = ["About Us", "Sustainability", "Careers", "Press", "Affiliate Program", "Store Locator"];

const TrustItem = ({ svgPath, label }) => (
  <div style={styles.trustItem}>
    <svg width="15" height="15" viewBox="0 0 24 24" fill="#9ca3af">
      <path d={svgPath} />
    </svg>
    {label}
  </div>
);

const TRUST_ITEMS = [
  {
    label: "Free shipping over ₹999",
    svgPath:
      "M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
  },
  {
    label: "Easy 30-day returns",
    svgPath:
      "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  },
  {
    label: "Secure checkout",
    svgPath:
      "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",
  },
  {
    label: "24/7 support",
    svgPath:
      "M11.5 2C6.81 2 3 5.81 3 10.5S6.81 19 11.5 19h.5v3c4.86-2.34 8-7 8-11.5C20 5.81 16.19 2 11.5 2zm1 14.5h-2v-2h2v2zm0-4h-2c0-3.25 3-3 3-5 0-1.1-.9-2-2-2s-2 .9-2 2h-2c0-2.21 1.79-4 4-4s4 1.79 4 4c0 2.5-3 2.75-3 5z",
  },
  {
    label: "Cash on delivery",
    svgPath:
      "M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z",
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer style={styles.footer}>
      {/* Top grid */}
      <div style={styles.footerTop}>
        {/* Brand */}
        <div>
          <h2 style={styles.brandName}>Maison™</h2>
          <p style={styles.brandTagline}>
            Thoughtfully crafted goods for everyday living. Free shipping on orders over ₹999.
          </p>
          <div style={styles.socialRow}>
            {SOCIAL_ICONS.map((icon) => (
              <SocialIcon key={icon.label} {...icon} />
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 style={styles.colHeading}>Shop</h4>
          <ul style={styles.linkList}>
            {SHOP_LINKS.map((item) => (
              <li key={item} style={styles.linkItem}>
                <a href="#" style={styles.link}>{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer care */}
        <div>
          <h4 style={styles.colHeading}>Customer care</h4>
          <ul style={styles.linkList}>
            {CARE_LINKS.map((item) => (
              <li key={item} style={styles.linkItem}>
                <a href="#" style={styles.link}>{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 style={styles.colHeading}>Company</h4>
          <ul style={styles.linkList}>
            {COMPANY_LINKS.map((item) => (
              <li key={item} style={styles.linkItem}>
                <a href="#" style={styles.link}>{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Newsletter */}
      <div style={styles.newsletterSection}>
        <div>
          <h5 style={styles.newsletterHeading}>Get 10% off your first order</h5>
          <p style={styles.newsletterSubtext}>
            Subscribe for exclusive deals, new arrivals & restocks.
          </p>
        </div>
        {subscribed ? (
          <p style={{ fontSize: "13px", color: "#10b981", fontWeight: "500" }}>
            Thanks for subscribing!
          </p>
        ) : (
          <div style={styles.newsletterForm}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              aria-label="Email for newsletter"
              style={styles.emailInput}
            />
            <button onClick={handleSubscribe} style={styles.subscribeBtn}>
              Subscribe
            </button>
          </div>
        )}
      </div>

      {/* Trust bar */}
      <div style={styles.trustBar}>
        {TRUST_ITEMS.map((item) => (
          <TrustItem key={item.label} {...item} />
        ))}
      </div>

      {/* Bottom row */}
      <div style={styles.footerBottom}>
        <p style={styles.copyright}>&copy; {new Date().getFullYear()} Maison. All rights reserved.</p>
        <div style={styles.paymentIcons}>
          {["Visa", "Mastercard", "UPI", "Paytm", "COD"].map((method) => (
            <span key={method} style={styles.payPill}>{method}</span>
          ))}
        </div>
        <div style={styles.bottomLinks}>
          {["Privacy Policy", "Terms of Service", "Cookie Settings", "Sitemap"].map((item) => (
            <a key={item} href="#" style={styles.bottomLink}>{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}