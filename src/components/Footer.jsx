import { Icon } from './ui.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>&copy; {new Date().getFullYear()} Mohd Anas. All rights reserved.</p>
        <a href="#home" className="icon-btn" aria-label="Back to top"><Icon name="fa-arrow-up" /></a>
      </div>
    </footer>
  );
}
