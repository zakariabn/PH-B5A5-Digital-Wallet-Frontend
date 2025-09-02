import AboutPage from "@/pages/info/AboutPage";
import FaqPage from "@/pages/info/FaqPage";
import LandingPage from "@/pages/LandingPage";
import FeaturesPage from "@/pages/marketing/FeaturesPage";

export const publicRouteItems = [
  {
    title: "Home",
    url: "/",
    component: LandingPage,
    requiredRoles: null,
  },
  {
    title: "Features",
    url: "/features",
    component: FeaturesPage,
    requiredRoles: null,
  },
  {
    title: "About",
    url: "/about",
    component: AboutPage,
    requiredRoles: null,
  },
  {
    title: "FAQ",
    url: "/faq",
    component: FaqPage,
    requiredRoles: null,
  },
];
