import { Link } from "react-router-dom";
import { ROUTES } from "../../../utils/v2Utils/routes";
import LegalLayout, { List, Mail, Term, type LegalSection } from "./LegalLayout";

const UPDATED = "9 December 2026";

const ext = "underline underline-offset-4 text-ink";

const sections: LegalSection[] = [
  {
    id: "controller",
    title: "Who is responsible for your data",
    body: <>
      <p>
        Hodrac is owned and operated by <Term>Ionva Limited</Term>, a technology company incorporated in Nigeria
        ("Ionva", "we", "us"). Ionva is the data controller for the personal data described in this policy.
      </p>
      <p>
        We process personal data in line with the <Term>Nigeria Data Protection Act 2023</Term> (NDPA) and, where it
        applies to you, other data protection laws such as the EU and UK General Data Protection Regulation (GDPR).
      </p>
      <p>
        When you book a seat on a hosted trip, the <Term>host</Term> also receives some of your details to run the trip
        (see section 5). The host decides how they use those details for the trip and is responsible for that use.
      </p>
      <p>For any privacy question or request, contact us at <Mail />.</p>
    </>,
  },
  {
    id: "collect",
    title: "What we collect",
    body: <>
      <p><Term>Information you give us</Term></p>
      <List>
        <li><Term>Account details:</Term> your name, email address and password (stored only in hashed form), and optionally a profile picture.</li>
        <li><Term>Country:</Term> your home country, used to show prices in your currency.</li>
        <li>
          <Term>Travel preferences:</Term> your answers to the short quiz (who you travel with, what excites you, how you
          like to spend, what matters most).
        </li>
        <li>
          <Term>Your content:</Term> wishlists you create or edit, collaborators you invite, trips you post, requests to
          join trips (including any message you write to the trip's organiser), and messages you send in trip chats.
        </li>
        <li>
          <Term>Communication choices:</Term> your settings for email notifications and the newsletter, and the email
          address you give if you sign up for the newsletter without an account.
        </li>
        <li>
          <Term>Messages to us:</Term> what you send through the contact form, or, for businesses, the partner enquiry
          form (company name, contact name, email, website, type of business, what you're interested in and your
          message).
        </li>
      </List>

      <p className="mt-2"><Term>If you book a seat on a hosted trip</Term></p>
      <List>
        <li><Term>Contact phone number</Term>, if you give one when you ask to join, so the host can reach you.</li>
        <li>
          <Term>Payment records:</Term> each payment's amount, fees, date, reference, status, and any refund or dispute.
          You pay on Paystack's own page, so we never see or store your full card number. Paystack sends us a record
          of each transaction, which may include your email address, the payment method and masked card details (such
          as the card type and last four digits), and we keep it as proof of payment.
        </li>
        <li>
          <Term>Your acceptance of the host's terms:</Term> the version you accepted, when you accepted it, your IP address,
          your browser details, and a fingerprint of the terms text, so there is evidence of what you agreed to.
        </li>
        <li><Term>Instalment dates</Term> you choose, where the host lets travellers pick their own dates.</li>
        <li>
          <Term>Trip status:</Term> whether your request was approved, when a seat hold expires, reminders sent, and, if
          a host removes you for a missed payment, the date and the reason they gave.
        </li>
      </List>

      <p className="mt-2"><Term>If you become a host</Term></p>
      <List>
        <li>
          <Term>Host profile:</Term> your display or business name, link name, bio, logo, Instagram handle and WhatsApp
          number.
        </li>
        <li>
          <Term>Verification details:</Term> your CAC registration number, an identity document (national ID, passport
          or driver's licence) and links to past trips you have run. Each is optional, but they help us decide whether
          to verify you. We also record our decision, when we made it, and any reason we gave.
        </li>
        <li>
          <Term>Payout account:</Term> your bank and account number, which we pass to Paystack to set up your payouts. We
          keep only the bank name, the account name and the last four digits of the account number. We ask for your
          Hodrac password before the account can be changed.
        </li>
        <li>
          <Term>Trip and payment details:</Term> your trips, prices, payment plans and terms, payments you record by hand
          (such as bank transfers or cash) and refunds you make.
        </li>
      </List>

      <p className="mt-2"><Term>Information collected as you use Hodrac</Term></p>
      <List>
        <li>
          <Term>Activity:</Term> the destinations and wishlists you view and save, what you search for, and when you start
          or finish the quiz.
        </li>
        <li>
          <Term>Sign-in details:</Term> when you last signed in and were active, and the browser and device type of each
          signed-in session, so we can keep your account secure.
        </li>
        <li>
          <Term>Partner clicks:</Term> when you select a Partner's booking button, we record the click, the page it came
          from, the time, your account (if you are signed in) or a random visitor ID (if you are not), and basic technical
          details such as browser type, the referring page and whether the visit looks automated.
        </li>
        <li>
          <Term>Usage and device data:</Term> how you move around and interact with pages, device and browser type,
          screen size, approximate location derived from your IP address, and pages visited. Much of this is collected
          with Microsoft Clarity and the Meta Pixel (see section 8).
        </li>
        <li>
          <Term>Trip page views:</Term> daily counts of views of each hosted trip page and where visitors came from. These
          counts don't identify anyone.
        </li>
      </List>

      <p className="mt-2"><Term>Information we work out</Term></p>
      <List>
        <li>
          <Term>Travel profile:</Term> from your quiz answers and activity we estimate a traveller type, a budget style,
          an approximate spending bracket and travel-personality scores (for example how adventurous or social your choices
          are). See section 4.
        </li>
      </List>

      <p className="mt-2">
        Apart from a host's identity document, we do not ask for, and ask you not to share, sensitive data such as health
        information, religious beliefs or government ID numbers. Please don't include it in messages or trip posts.
      </p>
    </>,
  },
  {
    id: "use",
    title: "How we use it, and our legal basis",
    body: <>
      <List>
        <li>
          <Term>To run your account and the features you use</Term>: sign-in, saving and sharing wishlists, collaborators,
          trip posts, trip chats and notifications. <em>Basis: performing our contract with you.</em>
        </li>
        <li>
          <Term>To run hosted trips and payments</Term>: passing your request to the host, taking payments through
          Paystack, sending receipts, payment reminders and seat-hold warnings, keeping proof of terms you accepted, and
          handling refunds and disputes. <em>Basis: performing our contract with you, and our legal obligations to keep
          financial records.</em>
        </li>
        <li>
          <Term>To verify hosts</Term>: checking the details hosts give us before they can take payments, and setting up
          their payouts with Paystack. <em>Basis: our legitimate interest in protecting travellers from fraud, and
          performing our contract with the host.</em>
        </li>
        <li>
          <Term>To personalise Hodrac</Term>: recommending wishlists, destinations and trips that suit your travel profile,
          and showing prices in your currency. <em>Basis: our legitimate interest in providing relevant recommendations, and
          your consent where you choose to answer the quiz.</em>
        </li>
        <li>
          <Term>To work with Partners</Term>: showing relevant Partner offers, recording booking clicks, and reporting to
          Partners on how their listings perform. <em>Basis: our legitimate interest in funding Hodrac through Partners.</em>
        </li>
        <li>
          <Term>To understand and improve Hodrac</Term>: analytics, session replays and aggregated audience insights.
          <em> Basis: our legitimate interest in improving the Service.</em>
        </li>
        <li>
          <Term>To measure and improve our advertising</Term>: seeing which of our ads on Facebook and Instagram bring
          people to Hodrac, and showing our ads to people likely to be interested. <em>Basis: our legitimate interest in
          promoting Hodrac.</em>
        </li>
        <li>
          <Term>To email you</Term>:
          <List>
            <li>
              account and service emails, such as email confirmation, password resets, receipts, payment reminders and
              changes to your payout account. <em>Basis: performing our contract with you.</em>
            </li>
            <li>
              a summary of activity on your trips, if you haven't visited for a while. You can turn this off in your
              account settings. <em>Basis: our legitimate interest in keeping you up to date.</em>
            </li>
            <li>
              hosts get a weekly report on their trips. <em>Basis: performing our contract with the host.</em>
            </li>
            <li>
              our weekly newsletter of new travel guides, itineraries and events. If you have an account, you get it
              unless you turn it off; you can do that on your{" "}
              <Link to={ROUTES.AUTH.ACCOUNT} className={ext}>account page</Link> or with the unsubscribe link in any issue.
              If you sign up without an account, we send it only because you asked. <em>Basis: our legitimate interest in
              telling our users about Hodrac, or your consent if you signed up without an account.</em>
            </li>
          </List>
        </li>
        <li>
          <Term>To keep Hodrac safe</Term>: preventing fraud, spam, bot traffic and abuse, investigating payment disputes,
          enforcing our <Link to={ROUTES.PUBLIC.TERMS} className={ext}>Terms</Link>, and responding to reports.
          <em> Basis: legitimate interests and legal obligations.</em>
        </li>
        <li>
          <Term>To meet legal obligations</Term>, for example keeping financial records and responding to lawful requests
          from authorities.
        </li>
      </List>
    </>,
  },
  {
    id: "profiling",
    title: "Personalisation and profiling",
    body: <>
      <p>
        Hodrac's core feature is matching you with trips that fit you. To do this we automatically build a travel profile
        from your quiz answers and what you view, save and search for. It decides what we recommend first and which
        Partner offers you see. It is never used to make decisions with legal or similarly significant effects on you,
        such as approving or refusing you for anything.
      </p>
      <p>
        Hosts decide for themselves whether to approve a request to join their trip. Hodrac staff, not an automated
        system, decide whether to verify a host.
      </p>
      <p>
        You can skip the quiz, change your answers, or ask us at <Mail /> to stop using your activity for personalisation.
        Recommendations will then be more general.
      </p>
    </>,
  },
  {
    id: "share",
    title: "Who we share it with",
    body: <>
      <p><Term>We do not sell your personal data.</Term> We share it only as follows:</p>
      <List>
        <li>
          <Term>Other users</Term> see what you choose to make visible: your display name and picture, trips you post,
          requests to join trips, messages in trip chats, and wishlists you share with collaborators. Anyone with a
          wishlist share link can view that wishlist until you turn sharing off.
        </li>
        <li>
          <Term>Hosts</Term>: when you ask to join a hosted trip, the host sees your name, email address, the phone number
          you gave (or the one on your account), your request message, whether and when you accepted their terms, and
          what you have paid and still owe. Hosts can download this as a list and contact you by email or WhatsApp. Hosts
          must use it only to run their trip.
        </li>
        <li>
          <Term>Travellers</Term> see a host's public details: the display name, logo, verified badge and anything else
          the host adds to their trip pages. We never show travellers a host's identity document, verification details or
          bank details.
        </li>
        <li>
          <Term>Paystack</Term> processes all payments on hosted trips (see section 6).
        </li>
        <li>
          <Term>Partners</Term>: when you select a booking button you go to the Partner's website, which may be able to see
          that you came from Hodrac (for example through tags added to the link) and will collect data under its own
          privacy policy. We share click and audience statistics with Partners only in aggregated form that does not
          identify you. Groups smaller than three people are combined so no individual stands out.
        </li>
        <li>
          <Term>Service providers</Term> who process data for us under contract:
          <List>
            <li>Render (hosting our servers and main database) and MongoDB Atlas (storing activity and travel profiles);</li>
            <li>Vercel (hosting the website) and Vercel Blob and Cloudflare R2 (storing images shown on the site);</li>
            <li>our email delivery provider, which sends account emails, receipts, reminders and newsletters;</li>
            <li>Railway, which hosts our search service and receives the text of searches, without your name or account;</li>
            <li>Microsoft Clarity for analytics, and Meta Platforms for advertising measurement (the Meta Pixel);</li>
            <li>EmailJS, which delivers messages from our contact form.</li>
          </List>
        </li>
        <li>
          <Term>Hodrac staff</Term> can see account, trip and payment details, read trip chats, and view host verification
          documents, but only to run Hodrac, verify hosts, handle payment problems and disputes, and deal with reports
          and abuse. Access to verification documents is limited and uses links that expire after a few minutes.
        </li>
        <li>
          <Term>Authorities or others</Term> where required by law, or to protect the rights, property or safety of our
          users, the public or Ionva.
        </li>
        <li>
          <Term>A buyer or successor</Term> if Ionva or Hodrac is involved in a merger, acquisition or sale of assets, in
          which case this policy will continue to protect your data.
        </li>
      </List>
    </>,
  },
  {
    id: "payments",
    title: "Payments and Paystack",
    body: <>
      <p>
        Payments on hosted trips are handled by{" "}
        <a href="https://paystack.com/terms?section=privacy-policy" target="_blank" rel="noopener noreferrer" className={ext}>
          Paystack
        </a>, a licensed payment provider. You enter your card or bank details on Paystack's page, not on Hodrac, and
        Paystack processes them under its own privacy policy.
      </p>
      <List>
        <li>
          <Term>Travellers:</Term> we send Paystack your email address, the amount, and references that link the payment to
          your trip. Paystack splits each payment so the host's share goes straight to the host's bank account and
          Hodrac's fee comes to us. Hodrac never holds your money.
        </li>
        <li>
          <Term>Hosts:</Term> we send Paystack your display name, email address, bank and account number to set up your
          payouts and check the name on the account. Paystack may carry out its own checks on you as required by law.
        </li>
      </List>
    </>,
  },
  {
    id: "transfers",
    title: "International transfers",
    body: <>
      <p>
        Some of our service providers store or process data outside Nigeria, for example in the United States or the
        European Union. Where we transfer personal data abroad, we rely on safeguards recognised by the NDPA, such as
        the receiving country's adequate level of protection, contractual protections, or your consent.
      </p>
    </>,
  },
  {
    id: "cookies",
    title: "Cookies, local storage, Microsoft Clarity and the Meta Pixel",
    body: <>
      <p><Term>Essential storage.</Term> We use your browser's local storage to keep you signed in (login tokens), and to
        remember settings such as your currency. Hodrac does not work properly without it.</p>
      <p>
        <Term>Booking-click cookie.</Term> When you select a Partner's booking button, our server sets a cookie called{" "}
        <code>hodrac_vid</code>. It holds a random ID, lasts up to one year, and is used only to count clicks on booking
        links and tell repeat clicks apart. It cannot be read by Partners or by the pages you visit.
      </p>
      <p>
        <Term>Microsoft Clarity.</Term> We use Microsoft Clarity to understand how people use Hodrac through heatmaps,
        session replays and usage statistics. Clarity records interactions such as clicks, scrolling and mouse movement,
        along with device and browser details and approximate location. We also send Clarity labels for key steps, such as
        a host publishing a trip or a traveller accepting terms, without names, emails or amounts paid. Clarity masks text
        typed into form fields by default, so we do not intend it to capture passwords or other details you enter.
        Microsoft may use this data as described in the{" "}
        <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className={ext}>
          Microsoft Privacy Statement
        </a>.
      </p>
      <p>Clarity sets cookies including:</p>
      <List>
        <li><code>_clck</code>: identifies a returning visitor (up to 1 year).</li>
        <li><code>_clsk</code>: groups page views into one session (1 day).</li>
        <li><code>CLID</code>, <code>MUID</code>: identify a browser across sites that use Clarity (up to 1 year).</li>
        <li><code>ANONCHK</code>, <code>SM</code>, <code>MR</code>: short-lived technical cookies set by Microsoft.</li>
      </List>
      <p>
        <Term>Meta Pixel.</Term> We use the Meta Pixel, a tool from Meta Platforms (Facebook and Instagram), to measure
        how well our ads work and to show our ads to people who may be interested in Hodrac. When you visit Hodrac, the
        pixel tells Meta which pages you viewed, along with your browser and device details and IP address. If you are
        signed in to Facebook or Instagram, Meta may link this to your account. We don't send Meta your name, email
        address or what you type into forms. Meta uses this data as described in its{" "}
        <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className={ext}>
          Privacy Policy
        </a>, and you can control the ads you see in your Facebook or Instagram ad preferences. The pixel sets the{" "}
        <code>_fbp</code> cookie (up to 90 days) to recognise returning browsers, and <code>_fbc</code> when you arrive
        from a Meta ad.
      </p>
      <p>
        <Term>Newsletters</Term> don't contain tracking pixels, and we don't track whether you open them or which links you
        select.
      </p>
      <p>
        You can block or delete these cookies in your browser settings, or use a privacy extension that blocks
        analytics and advertising scripts. Hodrac will keep working if you do.
      </p>
    </>,
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: <>
      <List>
        <li>Account data and your content: while your account is open. When you delete your account, we delete or anonymise it within 30 days, except as below.</li>
        <li>Messages already sent in shared trip chats may remain visible to other members, shown without your profile.</li>
        <li>
          Payment records, receipts, refunds, disputes and records of terms you accepted: for as long as tax, accounting
          and financial laws require, and while a dispute or chargeback could still be raised, even after you delete your
          account.
        </li>
        <li>
          Host identity documents: deleted 90 days after we decide whether to verify the host. We keep the decision, its
          date and the reason. A new upload replaces the old document straight away.
        </li>
        <li>Raw records of what you view and save: 90 days. Your travel profile built from them is kept while your account is open.</li>
        <li>Partner click records: as long as needed for partner reporting, then deleted or anonymised. Aggregated statistics that don't identify you may be kept.</li>
        <li>Booking links include a personal tracking token that expires after 7 days.</li>
        <li>Newsletter sign-ups without an account: until you unsubscribe. We then keep your email address marked as unsubscribed, so we don't email you again by mistake.</li>
        <li>Clarity data is kept by Microsoft in line with Clarity's retention settings, and Meta Pixel data by Meta in line with its own policies.</li>
        <li>Some records may be kept longer where the law requires it or to resolve disputes.</li>
      </List>
    </>,
  },
  {
    id: "rights",
    title: "Your rights",
    body: <>
      <p>Subject to the law, you have the right to:</p>
      <List>
        <li>be informed about how we use your data (this policy);</li>
        <li>access a copy of your personal data;</li>
        <li>correct inaccurate or incomplete data. You can update most details yourself on your <Link to={ROUTES.AUTH.ACCOUNT} className={ext}>account page</Link>;</li>
        <li>have your data deleted, apart from records we must keep by law (see section 9);</li>
        <li>restrict or object to processing, including personalisation, profiling and the newsletter;</li>
        <li>receive your data in a portable format;</li>
        <li>withdraw consent at any time, for example by turning off email notifications or the newsletter, without affecting earlier processing.</li>
      </List>
      <p>
        To use any of these rights, email <Mail /> from the address on your account. We may need to confirm your
        identity, and we aim to respond within 30 days.
      </p>
      <p>
        If you are unhappy with how we handle your data, you can complain to the{" "}
        <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer" className={ext}>Nigeria Data Protection Commission</a>,
        or to your local data protection authority if you live elsewhere. We'd appreciate the chance to resolve it first.
      </p>
    </>,
  },
  {
    id: "security",
    title: "Security",
    body: <>
      <p>
        We use technical and organisational measures to protect your data, including encrypted connections (HTTPS),
        hashed passwords, restricted staff access, and a password check before a host's payout account can be changed.
        Host identity documents are never public and can only be opened by Hodrac staff through short-lived links.
      </p>
      <p>
        No system is completely secure, so please use a strong, unique password and tell us at <Mail /> if you think your
        account has been compromised. If a breach puts your rights at risk, we will notify you and the regulator as the
        law requires.
      </p>
    </>,
  },
  {
    id: "children",
    title: "Children",
    body: <>
      <p>
        Hodrac is only for people aged 18 and over. We do not knowingly collect data from anyone under 18. If you
        believe a child has given us personal data, contact <Mail /> and we will delete it.
      </p>
    </>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <>
      <p>
        We may update this policy as Hodrac changes. We will update the date at the top and, for significant changes,
        tell you by email or in the app before they take effect.
      </p>
    </>,
  },
  {
    id: "contact",
    title: "Contact us",
    body: <>
      <p>Ionva Limited, Nigeria · <Mail /></p>
    </>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated={UPDATED}
      intro={<>
        <p>
          This policy explains what personal data Hodrac collects, why, who we share it with, and the choices you have.
        </p>
        <p>
          In short: we use your quiz answers and activity to recommend trips that suit you. We don't sell your data.
          Payments on hosted trips go through Paystack, and the host of a trip you join sees the details they need to run
          it. Hosts give us verification details, and we delete their ID documents 90 days after we decide. We use
          Microsoft Clarity to understand how the site is used, and the Meta Pixel to measure our ads on Facebook and
          Instagram. Partners only get statistics that can't identify you.
        </p>
      </>}
      sections={sections}
    />
  );
}
