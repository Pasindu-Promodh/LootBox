import { Box, Container, Link, Typography } from "@mui/material";
import { usePageTitle } from "../utils/usePageTitle";
import { getWhatsAppLink } from "../utils/whatsapp";

const UPDATED = "26 December 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box component="section" sx={{ mb: 3 }}>
      <Typography variant="h6" component="h2" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

const P = ({ children }: { children: React.ReactNode }) => (
  <Typography variant="body1" sx={{ mb: 1.5, lineHeight: 1.7 }}>
    {children}
  </Typography>
);

const List = ({ items }: { items: React.ReactNode[] }) => (
  <Box component="ul" sx={{ mt: 0, mb: 1.5, pl: 3, lineHeight: 1.7 }}>
    {items.map((item, i) => (
      <li key={i}>
        <Typography variant="body1" component="span">
          {item}
        </Typography>
      </li>
    ))}
  </Box>
);

export default function PrivacyPage() {
  usePageTitle("Privacy Policy");
  const whatsapp = (
    <Link href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
      WhatsApp +94 75 700 7562
    </Link>
  );

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
      <Typography variant="h4" component="h1" fontWeight={700} gutterBottom>
        Privacy Policy
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Last updated: {UPDATED}
      </Typography>

      <P>
        Pickio (pickio.lk) is an online shop in Sri Lanka. This page explains what
        personal information we collect when you use our website, why we need it, who
        we share it with, and the choices you have.
      </P>

      <Section title="What we collect">
        <List
          items={[
            <>
              <strong>Your Google account details</strong>, when you sign in with Google:
              your name, email address and profile picture. We never see your Google
              password.
            </>,
            <>
              <strong>Delivery details</strong>, when you place an order or fill in your
              profile: your name, address, district and one or two phone numbers.
            </>,
            <>
              <strong>Your orders</strong>: the products, prices, delivery fee, order
              status and courier tracking number.
            </>,
            <>
              <strong>Messages</strong> you send us on WhatsApp.
            </>,
          ]}
        />
        <P>
          We take payment only as cash on delivery, so we never collect card or bank
          details on this website.
        </P>
      </Section>

      <Section title="Why we use it">
        <List
          items={[
            "To sign you in and show you your orders.",
            "To deliver your order and contact you about it.",
            "To answer your questions and handle returns or problems.",
            "To keep records of our sales.",
          ]}
        />
        <P>
          We do not sell your information, and we do not use it for advertising.
        </P>
      </Section>

      <Section title="Who we share it with">
        <P>We share only what is needed to run the shop and deliver your order:</P>
        <List
          items={[
            <>
              <strong>Our supplier and their courier</strong>: your name, address,
              district, phone numbers and the items ordered, so they can pack and
              deliver your parcel. We send these to the supplier over WhatsApp.
            </>,
            <>
              <strong>Supabase</strong>: stores our database and handles sign-in. Its
              servers are in Singapore.
            </>,
            <>
              <strong>Google</strong>: provides "Sign in with Google".
            </>,
            <>
              <strong>WhatsApp (Meta)</strong>: carries our messages with you and with
              our supplier.
            </>,
            <>
              <strong>Anthropic</strong>: we use its AI service to read our supplier's
              messages about orders. To match a message to the right order, it can see
              the order code, your name, phone number and the items ordered.
            </>,
            <>
              <strong>GitHub</strong>: hosts this website.
            </>,
          ]}
        />
        <P>
          We may also share information if the law requires it.
        </P>
      </Section>

      <Section title="Cookies and storage on your device">
        <P>
          The website stores your sign-in session, your cart and your wishlist in your
          browser, so they are still there when you come back. We do not use
          advertising or tracking cookies.
        </P>
      </Section>

      <Section title="How long we keep it">
        <P>
          We keep your account and profile while you use Pickio. We keep order records
          for as long as we need them for our business and legal records. You can ask
          us to delete your account and profile at any time.
        </P>
      </Section>

      <Section title="Your choices">
        <P>
          You can view and change your delivery details on your Profile page. You can
          also ask us to give you a copy of your information, correct it, or delete
          your account. To do any of these, message us on {whatsapp}.
        </P>
      </Section>

      <Section title="Security">
        <P>
          Your information is sent over encrypted connections, and only you and the
          Pickio team can see your orders. No system is perfectly secure, but we work
          to protect your information.
        </P>
      </Section>

      <Section title="Children">
        <P>
          Pickio is not meant for children under 16. Please ask a parent or guardian to
          place the order.
        </P>
      </Section>

      <Section title="Changes to this policy">
        <P>
          If we change this policy, we will update this page and the date at the top.
        </P>
      </Section>

      <Section title="Contact us">
        <P>Questions about your privacy? Message us on {whatsapp}.</P>
      </Section>
    </Container>
  );
}
