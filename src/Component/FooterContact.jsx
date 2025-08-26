import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import './FooterContact.css';

export function FooterContact() {
  return (
    <footer id="contact" className="footer-container">
      <div className="footer-content">
        <div className="footer-info">
          <h3>Contact Me</h3>
          <div className="contact-details">
            <p><strong>Email:</strong> skvikash7667@gmail.com</p>
            <p><strong>Phone:</strong> +91 9523929950</p>
            <p><strong>Location:</strong> Delhi, India</p>
          </div>

          <div className="social-icons">
            <a 
              href="https://www.linkedin.com/in/vikashkumar20/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            
            <a 
              href="https://github.com/vikashkumar-20" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
          </div>
        </div> {/* ✅ closing footer-info div */}

        <div className="footer-message">
          <p>
            &copy; {new Date().getFullYear()} Vikash Kumar. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
