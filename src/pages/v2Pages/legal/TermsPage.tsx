import { Link } from "react-router-dom";
import { ROUTES } from "../../../utils/v2Utils/routes";
import LegalLayout, { List, Mail, Term, type LegalSection } from "./LegalLayout";

const UPDATED = "9 December 2026";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: <>
      <p>
        Hodrac (the website at hodrac.com and any related apps and services, together the "Service") is owned and
        operated by <Term>Ionva Limited</Term>, a private company limited by shares incorporated in the Federal Republic
        of Nigeria under the Companies and Allied Matters Act 2020 ("Ionva", "we", "us" or "our").
      </p>
      <p>You can contact us at <Mail />.</p>
    </>,
  },
  {
    id: "agreement",
    title: "Agreeing to these terms",
    body: <>
      <p>
        By creating an account or using the Service you agree to these Terms of Service and confirm that you have read
        our <Link to={ROUTES.PUBLIC.PRIVACY} className="underline underline-offset-4 text-ink">Privacy Policy</Link>.
        If you do not agree, please do not use the Service.
      </p>
      <p>
        You can browse public pages without an account. These terms still apply to that use.
      </p>
    </>,
  },
  {
    id: "eligibility",
    title: "Who can use Hodrac",
    body: <>
      <p>
        You must be <Term>at least 18 years old</Term> to create an account or use the trip-matching and messaging
        features. By using the Service you confirm that you are 18 or older and able to enter into a binding contract.
      </p>
      <p>We may close any account we reasonably believe belongs to someone under 18.</p>
    </>,
  },
  {
    id: "service",
    title: "What Hodrac does (and doesn't do)",
    body: <>
      <p>Hodrac is a travel discovery and planning platform. It helps you:</p>
      <List>
        <li>discover destinations and ready-made trip ideas ("wishlists") suited to you;</li>
        <li>save, create, edit and share your own wishlists and invite collaborators;</li>
        <li>post free trips and find other travellers to go with, and talk to them in trip chats;</li>
        <li>
          join paid group trips run by independent organisers ("hosts"), and pay for them through our payment partner,
          Paystack ("hosted trips");
        </li>
        <li>read travel guides and find events;</li>
        <li>reach third-party travel providers ("Partners") through booking links.</li>
      </List>
      <p>
        <Term>Hodrac is not a travel agent or tour operator.</Term> We do not sell, arrange or provide flights,
        accommodation, tours or other travel services. Hosted trips are organised and run by their hosts, not by Ionva.
        We provide the platform that lets hosts list trips and take payments, but we are not a party to the agreement for
        the trip itself, or to any agreement you make with a Partner or with another user.
      </p>
      <p>
        Itineraries, prices, costs and other information on Hodrac are for inspiration and planning only. They may be
        estimates, may change, and may not be accurate or complete. Prices shown in your local currency are converted
        from US dollars using indicative exchange rates and are approximate. Always check details directly with the
        provider before you book or travel.
      </p>
    </>,
  },
  {
    id: "account",
    title: "Your account",
    body: <>
      <List>
        <li>Give accurate information when you register and keep it up to date.</li>
        <li>Keep your password secret. You are responsible for everything done through your account.</li>
        <li>Tell us straight away at <Mail /> if you think someone else has accessed your account.</li>
        <li>One person, one account. Do not create accounts for others or impersonate anyone.</li>
      </List>
      <p>
        You can stop using the Service at any time. To delete your account, email us at <Mail /> from the address you
        registered with.
      </p>
    </>,
  },
  {
    id: "partners",
    title: "Partners, sponsored content and booking links",
    body: <>
      <p>
        Some destinations and wishlists show a booking button or a "Sponsored" or "Curated with" label. These come from
        Partners who may pay us for the placement or for the visits we send them. We label paid placements so you can
        tell them apart from other content.
      </p>
      <p>
        When you select a booking button, you leave Hodrac and go to the Partner's website. We record that the click
        happened, and the link may tell the Partner that you came from Hodrac. Anything you then buy is a contract
        between you and the Partner, on the Partner's terms and privacy policy. The Partner, not Ionva, is responsible
        for its services, prices, availability, cancellations, refunds and customer support.
      </p>
      <p>A Partner appearing on Hodrac is not a guarantee or endorsement of its services.</p>
    </>,
  },
  {
    id: "trips",
    title: "Travelling with other people",
    body: <>
      <p>
        Hodrac lets you post trips, ask to join other people's trips (including hosted trips) and message other
        travellers. Please read this section carefully.
      </p>
      <List>
        <li>
          <Term>We do not vet, background-check or verify travellers.</Term> We cannot confirm anyone's identity,
          intentions, or the accuracy of what they post. Hosts can apply to be verified (see "Hosted trips"), but other
          users are not checked.
        </li>
        <li>
          Any arrangement to meet, share costs or travel together is solely between you and the other users. You are
          responsible for your own decisions, safety and belongings.
        </li>
        <li>
          Take sensible precautions: meet first in public places, tell someone you trust about your plans, keep
          control of your own documents and money, and do not send money to people you have not met.
        </li>
        <li>
          Report anyone who behaves inappropriately to <Mail />. We may investigate and act on reports, but we are not
          obliged to monitor conversations or resolve disputes between users.
        </li>
      </List>
      <p>
        To the extent the law allows, Ionva is not responsible for the conduct of any user, on or off the Service, or
        for any loss, injury or damage arising from your interactions or travel with other users.
      </p>
    </>,
  },
  {
    id: "hosted-trips",
    title: "Hosted trips: booking and paying",
    body: <>
      <p>This section applies when you ask to join and pay for a hosted trip.</p>
      <List>
        <li>
          <Term>The host runs the trip.</Term> Your agreement for the trip is with the host. The host is responsible for
          delivering it as described, and for its itinerary, safety, changes and cancellations.
        </li>
        <li>
          <Term>The host's terms.</Term> Each hosted trip has the host's own refund and dropout terms. You must read and
          accept them before you pay. If the host changes them, you will be asked to accept the new version before your
          next payment. We keep a record of the version you accepted and when.
        </li>
        <li>
          <Term>Requests and seat holds.</Term> The host decides whether to approve your request. Once approved, your seat
          is held for a limited time (usually 48 hours, as shown on the trip). If you don't pay the deposit in that time,
          the hold expires and the seat may go to someone else.
        </li>
        <li>
          <Term>Payments.</Term> You pay through Paystack, on Paystack's own page. Each payment is split by Paystack: the
          host's share goes straight to the host's bank account and Hodrac's fee comes to us. Hodrac never holds your
          money. Paystack's own terms also apply to your payment.
        </li>
        <li>
          <Term>Hodrac's fee.</Term> We charge a fee of 2.5% of each payment, unless it is waived for that trip. The host
          decides whether you pay it on top of the seat price or the host pays it. Any fee you pay is shown before you pay.
          Hodrac's fee is not refundable.
        </li>
        <li>
          <Term>Instalments.</Term> If the trip has a payment plan, you must pay each instalment by its due date. Some
          hosts let you choose your own dates, which must be on or before the host's "everything paid by" date. We send
          email reminders before each due date, but paying on time is your responsibility.
        </li>
        <li>
          <Term>Missed payments.</Term> If an instalment is overdue, the host may remove you from the trip. Removal does
          not automatically refund anything you have paid. Whether you get money back depends on the host's terms.
        </li>
        <li>
          <Term>Refunds.</Term> Refunds are decided and paid by the host under their terms. Hodrac does not issue refunds
          for trips. If you have a problem with a trip or a refund, contact the host first. If you can't resolve it, tell
          us at <Mail /> and we will try to help, but we cannot force a host to pay. Please contact us before raising a
          chargeback with your bank.
        </li>
        <li>
          <Term>Payments made outside Hodrac.</Term> A host may record money you paid them directly, such as by bank
          transfer or cash. We cannot confirm those payments and are not responsible for them.
        </li>
        <li>
          <Term>Verified hosts.</Term> A "Verified" badge means Hodrac staff have reviewed information the host gave us,
          such as an identity document, business registration or proof of past trips. It is not a guarantee of the host's
          trips, conduct or finances.
        </li>
      </List>
    </>,
  },
  {
    id: "hosting",
    title: "Hosting on Hodrac",
    body: <>
      <p>
        This section applies if you set up a host profile. By doing so you agree to it, as well as to the rest of these
        terms.
      </p>
      <List>
        <li>
          <Term>Verification.</Term> You must give us accurate information. You must be verified before travellers can pay
          for your trips. We decide whether to verify you, and we may refuse, or remove your verification later, if we
          have concerns.
        </li>
        <li>
          <Term>Payouts.</Term> Payments are paid out to your bank account through a Paystack subaccount, and you must also
          follow Paystack's terms. Paystack's processing fee is deducted from your share. Paystack may carry out its own
          checks and may delay or refuse payouts. We ask for your Hodrac password before your payout account can be
          changed.
        </li>
        <li>
          <Term>Hodrac's fee.</Term> We charge 2.5% of each payment travellers make, unless we have agreed otherwise with you
          in writing (for example the free first departure for founding hosts, or an Operator plan). You choose whether
          travellers pay the fee on top of the seat price or you pay it from your share. The fee is not refunded when you
          refund a traveller.
        </li>
        <li>
          <Term>Your trips.</Term> You are responsible for delivering each trip as described and for everything about it,
          including transport, accommodation, activities, safety, insurance and any licences or permits the law requires.
          Describe your trips, prices and payment plans accurately.
        </li>
        <li>
          <Term>Your terms and refunds.</Term> You must publish clear refund and dropout terms, follow them, and pay any
          refunds due from your own funds. Changes to your terms apply to a traveller only once they have accepted them.
        </li>
        <li>
          <Term>Removing travellers.</Term> You may remove a traveller only as Hodrac allows, for example when an
          instalment is overdue, and you must give a reason. Any refund still follows your terms.
        </li>
        <li>
          <Term>Disputes and chargebacks.</Term> You must respond to traveller complaints and payment disputes about your
          trips. Where a chargeback or refund on your trip is charged to your share by Paystack, you bear it.
        </li>
        <li>
          <Term>Traveller details.</Term> You will see the names, email addresses and phone numbers of people who ask to
          join your trips. Use them only to run your trips, keep them secure, and follow data protection law. Do not add
          travellers to marketing lists without their consent.
        </li>
        <li>
          <Term>Suspension and closure.</Term> We may hide your trips, switch off your payouts, or close your host account if
          you break these terms, if travellers complain, or if we suspect fraud. Travellers who have already paid keep
          access to their trip details and receipts.
        </li>
      </List>
    </>,
  },
  {
    id: "events-guides",
    title: "Events and travel guides",
    body: <>
      <p>
        Event listings and travel guides are for information. Events are run by their organisers, not by Ionva. Dates,
        times, prices and line-ups can change, so check with the organiser before you go. Tickets are sold by the
        organiser or their ticketing site, on their terms.
      </p>
    </>,
  },
  {
    id: "content",
    title: "Your content",
    body: <>
      <p>
        "Your content" means anything you add to Hodrac, such as wishlists, trip posts, messages, your profile name and
        picture, and links you share. You keep ownership of your content.
      </p>
      <p>
        You give Ionva a worldwide, non-exclusive, royalty-free licence to host, store, copy, display, adapt (for example
        resize or format) and share your content as needed to run, improve and promote the Service. This licence ends
        when you delete the content or your account, except where your content has been shared with others (for example
        messages already sent in a trip chat) or where we must keep it by law.
      </p>
      <p>
        Content you make visible to others, such as trip posts, messages in trip chats, and wishlists you share by link,
        can be seen by those people. Anyone with a wishlist share link can view a read-only copy until you turn sharing off.
      </p>
      <p>You confirm that you have the right to post your content and that it does not break these terms or the law.</p>
    </>,
  },
  {
    id: "rules",
    title: "Rules of use",
    body: <>
      <p>When using Hodrac you must not:</p>
      <List>
        <li>harass, threaten, abuse, defraud or discriminate against anyone;</li>
        <li>post content that is unlawful, misleading, hateful, sexually explicit or that infringes anyone's rights;</li>
        <li>advertise, solicit money or promote commercial services to other users without our permission;</li>
        <li>share other people's personal information without their consent;</li>
        <li>impersonate any person or misrepresent your age or identity;</li>
        <li>
          scrape, copy or harvest data from the Service, use bots or automated tools against it, or try to interfere
          with its security or operation;
        </li>
        <li>list trips you don't intend to run, take payments under false pretences, or mislead travellers about a trip;</li>
        <li>use the Service to plan or carry out anything illegal.</li>
      </List>
      <p>
        We may remove content and suspend or close accounts that break these rules or that we reasonably believe put
        other users or Hodrac at risk. Where reasonable, we will tell you why.
      </p>
    </>,
  },
  {
    id: "ip",
    title: "Our content and intellectual property",
    body: <>
      <p>
        The Service, including its design, software, text, curated wishlists, images we own or license, and the Hodrac
        name and logo, belongs to Ionva or its licensors and is protected by intellectual property laws. You may use it
        for your own personal, non-commercial travel planning. You may not copy, sell, republish or create derivative
        works from it without our written permission.
      </p>
    </>,
  },
  {
    id: "changes-to-service",
    title: "Changes and availability",
    body: <>
      <p>
        We are continually developing Hodrac and may add, change or remove features at any time. We aim to keep the
        Service available but do not guarantee it will be uninterrupted, error-free or secure, and we may suspend it for
        maintenance or for reasons outside our control.
      </p>
    </>,
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: <>
      <p>
        The Service is provided "as is" and "as available". To the extent the law allows, we make no warranties, express
        or implied, about the Service or any content, Partner or user, including warranties of accuracy, fitness for a
        particular purpose or non-infringement.
      </p>
      <p>
        Travel carries inherent risks. You are responsible for checking visa, passport, health, insurance and safety
        requirements and any travel advisories before you travel.
      </p>
    </>,
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: <>
      <p>To the extent the law allows:</p>
      <List>
        <li>
          Ionva is not liable for any indirect, incidental, special or consequential loss, or for any loss of profit,
          data, opportunity or goodwill, arising from your use of the Service;
        </li>
        <li>
          Ionva is not liable for the acts or omissions of hosts, Partners, event organisers, other users, Paystack or
          any third-party website you reach through Hodrac, including a host's failure to run a trip or pay a refund;
        </li>
        <li>
          our total liability to you for any claim relating to the Service is limited to the greater of the amount you
          paid us in the 12 months before the claim (if any) and ₦50,000.
        </li>
      </List>
      <p>
        Nothing in these terms limits liability that cannot be limited by law, including liability for death or personal
        injury caused by our negligence, or for fraud.
      </p>
    </>,
  },
  {
    id: "indemnity",
    title: "Indemnity",
    body: <>
      <p>
        You agree to compensate Ionva for any claims, losses and reasonable costs (including legal fees) arising from your
        content, your breach of these terms, your trips if you are a host, or your dealings with other users or Partners,
        to the extent caused by you.
      </p>
    </>,
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: <>
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria. If you have a complaint, please contact
        us first at <Mail /> so we can try to resolve it informally. If we cannot resolve it within 30 days, either of us
        may take the dispute to the courts of the Federal Capital Territory, Abuja, which will have non-exclusive
        jurisdiction.
      </p>
      <p>
        If you live outside Nigeria, you may also have rights under the consumer laws of your country that these terms
        cannot override.
      </p>
    </>,
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: <>
      <p>
        We may update these terms from time to time. We will change the "last updated" date above and, for significant
        changes, let you know by email or in the app before they take effect. If you keep using Hodrac after the changes
        take effect, you accept the updated terms.
      </p>
      <p>
        If any part of these terms is found unenforceable, the rest stays in effect. If we do not enforce a right
        straight away, we have not waived it.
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

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated={UPDATED}
      intro={<p>
        These terms explain the rules for using Hodrac, what you can expect from us, and what we expect from you.
        We've tried to keep them clear. The most important parts are about Partners, travelling with other people,
        and booking or running hosted trips (sections 6 to 9).
      </p>}
      sections={sections}
    />
  );
}
