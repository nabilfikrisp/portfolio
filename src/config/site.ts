import type { Metadata } from "next";
import { HOSTING_URL, PROFILE_PICTURE_URL } from "./links";

const description =
  "nabilfikrisp's portfolio showcases frontend expertise in React, Next.js, and TypeScript, with dynamic projects and growing full-stack skills.";
const title = "nabilfikrisp - Full Stack Developer";

export const siteMetadata: Metadata = {
  metadataBase: new URL(HOSTING_URL),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: HOSTING_URL,
    siteName: "nabilfikrisp",
    locale: "en_US",
    images: [
      {
        url: `${HOSTING_URL}${PROFILE_PICTURE_URL}`,
        alt: "nabilfikrisp profile picture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: `${HOSTING_URL}${PROFILE_PICTURE_URL}`,
    site: "@nabilfikrisp",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "X6_NL2Lyr2W5newcTslUX_5i02rqC_7vLw6hsxe57o8",
  },
};
