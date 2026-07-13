import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React &amp; Three.js.
      </p>
      <a href="#top">Back to top ↑</a>
    </footer>
  )
}
