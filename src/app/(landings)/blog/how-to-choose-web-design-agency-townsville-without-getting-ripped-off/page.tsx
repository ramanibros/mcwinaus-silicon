import IconifyIcon from '@/components/IconifyIcon';
import Link from 'next/link';
import PostContent from './components/PostContent';
import PostTitle from './components/PostTitle';
import NavbarPage from "@/components/navbar/Navbar-page";
import Subscribe from "@/components/common/subscribe";
import Footer from "@/components/common/Footer";

export const metadata = {
    metadataBase: new URL("https://www.mcwinitech.com.au/"),

    title: "How to Choose a Web Design Agency in Townsville (Without Getting Ripped Off) | McWIN iTECH",
    description:
        "Looking for web design in Townsville? Learn how to spot red flags, avoid scams, and choose an agency that builds a website that actually works.",
    keywords: [
        "web design Townsville",
        "web design agency Townsville",
        "website designer Townsville",
        "web development Townsville",
        "Townsville web design cost",
        "local web design Townsville",
        "website design Townsville",
    ],

    alternates: {
        canonical: "https://www.mcwinitech.com.au/blog/how-to-choose-web-design-agency-townsville-without-getting-ripped-off",
    },
    openGraph: {
        type: "article",
        locale: "en_AU",
        url: "https://www.mcwinitech.com.au/blog/how-to-choose-web-design-agency-townsville-without-getting-ripped-off",
        siteName: "McWIN iTECH",
        title: "How to Choose a Web Design Agency in Townsville (Without Getting Ripped Off)",
        description: "Looking for web design in Townsville? Learn how to spot red flags, avoid scams, and choose an agency that builds a website that actually works.",
        images: [
            {
                url: "https://www.mcwinitech.com.au/images/McWIN_iTECH.png",
                width: 1200,
                height: 630,
                alt: "McWIN iTECH - Digital Growth Services Perth WA",
            },
        ],
    },

    // Twitter Card Tags
    twitter: {
        card: "summary_large_image",
        site: "@mcwinitech",
        creator: "@mcwinitech",
        title: "How to Choose a Web Design Agency in Townsville (Without Getting Ripped Off)",
        description: "Looking for web design in Townsville? Learn how to spot red flags, avoid scams, and choose an agency that builds a website that actually works.",
        images: ["https://www.mcwinitech.com.au/images/McWIN_iTECH.png"],
    },

    // Additional Meta Tags
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },

};

const Page = () => {
    return (
        <>
            <NavbarPage
                Headerclass="header navbar navbar-expand-lg bg-light navbar-sticky"
                headerSticky="navbar-stuck"
            />
            <nav className="container pt-4 mt-lg-3" aria-label="breadcrumb">
                <nav className="container pt-4 mt-lg-3" aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0">
                        <li className="breadcrumb-item">
                            <Link href="/">
                                <IconifyIcon icon="bx:home-alt" className="fs-lg me-1"/>
                                Home
                            </Link>
                        </li>
                        <span className="d-flex align-items-center mx-2">
                            <IconifyIcon icon="bx:chevrons-right"/>
                        </span>
                        <li className="breadcrumb-item">
                            <Link href="/blog">Blog</Link>
                        </li>
                        <span className="d-flex align-items-center mx-2">
                            <IconifyIcon icon="bx:chevrons-right"/>
                        </span>
                        <li className="breadcrumb-item active" aria-current="page">
                            How to Choose a Web Design Agency in Townsville (Without Getting Ripped Off)
                        </li>
                    </ol>
                </nav>
            </nav>
            <PostTitle/>
            <PostContent/>
            <Subscribe/>
            <Footer/>
        </>
    );
};

export default Page;