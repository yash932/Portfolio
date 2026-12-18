import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.location}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
