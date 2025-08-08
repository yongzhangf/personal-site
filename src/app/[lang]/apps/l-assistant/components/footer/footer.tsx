import Link from "next/link";
import { FooterBlur } from "./footer-blur";
import { page_routes } from "@/lib/routes-config";
import { Dictionary } from "@/lib/dictionaries";
import { GitHubIcon } from "@/components/ui/icons/brands";

type FooterInfo = {
  title: string;
  links: FooterInfoLink[];
};

type FooterInfoLink = {
  label: React.ReactNode;
  href: string;
  title: string;
};

const generateRefData = (dict: Dictionary): FooterInfo[] => {

  return [
    {
      title: dict.apps.lassistant.footer_about_title,
      links: [
        {
          label: dict.apps.lassistant.footer_about_m1,
          href: `/docs${page_routes[0].href}`,
          title: dict.apps.lassistant.footer_about_m1_desc,
        }
        // {
        //   label: "Features",
        //   href: "/#features",
        //   title: "See our features",
        // },
        // {
        //   label: "Pricing",
        //   href: "/pricing",
        //   title: "View pricing",
        // },
      ]
    },
    {
      title: dict.apps.lassistant.footer_resources_title,
      links: [
        {
          label: dict.apps.lassistant.footer_resources_m1,
          href: "#",
          title: dict.apps.lassistant.footer_resources_m1_desc,
        },
        {
          label: dict.apps.lassistant.footer_resources_m2,
          href: "#",
          title: dict.apps.lassistant.footer_resources_m2_desc,
        },
        {
          label: dict.apps.lassistant.footer_resources_m3,
          href: "#",
          title: dict.apps.lassistant.footer_resources_m3_desc,
        },
        {
          label: dict.apps.lassistant.footer_resources_m4,
          href: "#",
          title: dict.apps.lassistant.footer_resources_m4_desc,
        }
      ],
    },
    {
      title: dict.apps.lassistant.footer_terms_title,
      links: [
        {
          label: dict.apps.lassistant.footer_terms_m1,
          href: "l-assistant/terms",
          title: dict.apps.lassistant.footer_terms_m1_desc,
        }
        // {
        //   label: "Privacy Policy",
        //   href: "/privacy-policy",
        //   title: "Read our Privacy Policy",
        // },
        // {
        //   label: "Refund Policy",
        //   href: "/refund-policy",
        //   title: "Read our Refund Policy",
        // },
      ],
    },
    {
      title: dict.apps.lassistant.footer_social_title,
      links: [
        {
          label: (
            <div className="flex items-center gap-2">
              <GitHubIcon className="h-4 w-4" />
              <span>{ dict.apps.lassistant.footer_social_m1 }</span>
            </div>
          ),
          href: "https://github.com/yongzhangf",
          title: dict.apps.lassistant.footer_social_m1_desc,
        }
      ]
    }
  ];
}


export function Footer(dict: Dictionary) {
  const links = generateRefData(dict)
  return (
    <footer className="relative w-full -mt-25 overflow-hidden py-12 pt-37 md:py-25 md:pt-37">
      <FooterBlur />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-8 px-6 tracking-tight md:grid-cols-4">
        {links.map((link) => (
          <div key={link.title} className="mb-10 text-center">
            <h3 className="text-muted-foreground mb-8">{link.title}</h3>
            <ul className="flex flex-col items-center gap-8">
              {link.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    title={link.title}
                    target={link.href.startsWith("https://") ? "_blank" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
