import type { ReactNode } from 'react'
import { Shell } from '../components/Shell'

function Sec({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="lg-sec">
      <p className="label">{label}</p>
      {children}
    </section>
  )
}

export function Privacy() {
  return (
    <Shell>
      <main id="content" className="lg">
        <h1>privacy policy</h1>
        <p className="upd">last updated: 13 october 2026</p>

        <Sec label="#who we are">
          <p>
            This website, designluno.com, is operated by Yana S., an independent designer doing business as lunö studio
            (“we”, “us”)
          </p>
          <p>
            We are responsible for deciding how your personal information is used. If you have questions or want
            to exercise your privacy rights, email us at{' '}
            <a href="mailto:hey@designluno.com">hey@designluno.com</a>
          </p>
        </Sec>

        <Sec label="#what we collect">
          <p>
            <b>Contact form.</b> When you send us a message, we collect the information you provide, which may include
            your name, phone number, email address, and message. We also receive the date and time of your submission
          </p>
          <p>
            <b>Technical and security information.</b> When you visit the site, the site and its service providers may
            process technical information needed to deliver and protect it, such as your IP address, browser and device
            information, and request time. This may include server or security logs and can be processed whether
            or not you accept analytics cookies
          </p>
          <p>
            <b>Analytics.</b> If you accept analytics cookies, Google Analytics may collect information about how you
            use the site, such as pages viewed, interactions, referring website, approximate location, browser and
            device information, and cookie identifiers. See our <a href="/cookies/">cookie policy</a> for details
          </p>
        </Sec>

        <Sec label="#how we use your information">
          <p>We use your information to:</p>
          <ul>
            <li>reply to your inquiry and discuss a project</li>
            <li>prepare a proposal or estimate at your request</li>
            <li>understand how visitors use the site and improve it, if you accept analytics cookies</li>
            <li>operate, secure, and protect the site and form from spam or abuse</li>
          </ul>
          <p>We do not sell your personal information</p>
        </Sec>

        <Sec label="#legal bases">
          <p>
            We use the information you submit through the contact form to respond to your request and, where relevant,
            to take steps at your request before entering into a contract
          </p>
          <p>
            We may use technical information to operate and protect the site, prevent spam, and investigate misuse.
            Where applicable law requires us to identify a legal basis, we rely on our legitimate interest in keeping
            the site secure and available
          </p>
          <p>
            We use analytics information only with your consent. You can withdraw that consent at any time through
            cookie settings
          </p>
        </Sec>

        <Sec label="#who receives your information">
          <p>We use service providers to operate the site and handle inquiries:</p>
          <ul>
            <li>
              <b>Cloudflare</b> — DNS, security, and handling of the contact form
            </li>
            <li>
              <b>GitHub Pages</b> — website hosting
            </li>
            <li>
              <b>Telegram</b> — form submissions are sent to a private chat used by lunö studio so we can receive and
              respond to inquiries
            </li>
            <li>
              <b>Google Tag Manager and Google Analytics</b> — analytics, enabled only after you accept analytics cookies
            </li>
          </ul>
          <p>
            These providers process information as needed to provide their services. We may also disclose information
            if required by law or when reasonably necessary to protect our rights, the site, or others
          </p>
        </Sec>

        <Sec label="#cookies">
          <p>
            We use essential storage to operate the site and remember your cookie choice. Analytics cookies are used
            only if you accept them. You can review the cookies and similar technologies we use, and change your
            choice, in our <a href="/cookies/">cookie policy</a>
          </p>
        </Sec>

        <Sec label="#how long we keep your information">
          <p>
            We keep contact form inquiries for up to 12 months after our last meaningful contact, then delete them
            or remove details that identify you. If an inquiry becomes a project, we may keep relevant records for
            as long as needed to manage the project, meet legal obligations, or establish or defend legal claims
          </p>
          <p>
            We keep Google Analytics data for up to 14 months. The lifetime of an analytics cookie may be different from
            the retention period for analytics data. You can find cookie durations in our cookie policy
          </p>
        </Sec>

        <Sec label="#your privacy rights">
          <p>Depending on the law that applies to you, you may be able to ask us to:</p>
          <ul>
            <li>provide access to your personal information</li>
            <li>correct or delete it</li>
            <li>restrict or object to how we use it</li>
            <li>provide a copy of information you gave us, where the right to data portability applies</li>
            <li>stop processing based on consent by withdrawing that consent</li>
          </ul>
          <p>
            To make a request, email <a href="mailto:hey@designluno.com">hey@designluno.com</a> You may also complain
            to the data protection authority responsible for your location
          </p>
        </Sec>

        <Sec label="#international transfers">
          <p>
            Our service providers may process information in countries other than the one where you live, including the
            United States. Where the law requires safeguards for an international transfer, we use an applicable
            transfer mechanism. You can email us to ask for more information about the transfers relevant to your
            request
          </p>
        </Sec>

        <Sec label="#changes to this policy">
          <p>
            We may update this policy when our data practices change. The date at the top of this page shows when
            it was last updated
          </p>
        </Sec>

        <div className="lg-end">
          <a className="btn btn-pink" href="/">
            <i />
            back to home
          </a>
        </div>
      </main>
    </Shell>
  )
}

export function Cookies() {
  return (
    <Shell>
      <main id="content" className="lg">
        <h1>cookie policy</h1>
        <p className="upd">last updated: 13 october 2026</p>

        <Sec label="#what are cookies">
          <p>
            Cookies are small files that a website stores on your device. We also use similar technologies such
            as local storage.
          </p>
        </Sec>

        <Sec label="#how we use them">
          <p>
            <b>Necessary.</b> Keep the site working and remember your cookie choice. These are always on.
          </p>
          <p>
            <b>Preferences.</b> Remember your settings.
          </p>
          <p>
            <b>Analytics.</b> Help us understand how the site is used (Google Tag Manager and Google Analytics). They
            run only if you accept them.
          </p>
        </Sec>

        <Sec label="#what is stored">
          <ul>
            <li>
              <b>luno_consent</b> – your cookie choice (local storage, until you change it)
            </li>
            <li>
              <b>luno_pre</b> – remembers that you have already seen the intro animation (session storage, until you
              close the tab)
            </li>
            <li>
              <b>_ga, _ga_*</b> – Google Analytics, to tell visitors apart and count visits (up to 2 years, analytics
              only)
            </li>
          </ul>
        </Sec>

        <Sec label="#your choice">
          <p>Until you accept, analytics stay off. You can change your mind at any time:</p>
          <p>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                ;(window as unknown as { openCookieSettings?: () => void }).openCookieSettings?.()
              }}
            >
              open cookie settings
            </a>
          </p>
          <p>
            You can also block or delete cookies in your browser settings; some parts of the site may then work
            differently.
          </p>
        </Sec>

        <Sec label="#more information">
          <p>
            Read how we handle personal information in our <a href="/privacy/">privacy policy</a> or write to{' '}
            <a href="mailto:hey@designluno.com">hey@designluno.com</a>.
          </p>
        </Sec>

        <div className="lg-end">
          <a className="btn btn-pink" href="/">
            <i />
            back to home
          </a>
        </div>
      </main>
    </Shell>
  )
}
