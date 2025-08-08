import { Dictionary } from "@/lib/dictionaries";
import { FeaturesCarousel } from "./features-carousel";
import { FeaturesTabs } from "./features-tabs";
import { Badge } from "@/components/ui/badge";
import { ActivityIcon, ChartNoAxesColumnIcon, SlidersIcon, ZapIcon } from "lucide-react";

export type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
};

export function Features(dict: Dictionary) {
  const features = [
    {
      icon: <SlidersIcon size={20} />,
      title: dict.apps.lassistant.features_tab1_title,
      description: dict.apps.lassistant.features_tab1_desc,
      image: "/public/apps/l-assistant/p1.png",
    },
    {
      icon: <ZapIcon size={20} />,
      title: dict.apps.lassistant.features_tab2_title,
      description: dict.apps.lassistant.features_tab2_desc,
      image: "/public/apps/l-assistant/p2.png",
    },
    {
      icon: <ActivityIcon size={20} />,
      title: dict.apps.lassistant.features_tab3_title,
      description: dict.apps.lassistant.features_tab3_desc,
      image: "/public/apps/l-assistant/p3.png",
    },
    {
      icon: <ChartNoAxesColumnIcon size={20} />,
      title: dict.apps.lassistant.features_tab4_title,
      description: dict.apps.lassistant.features_tab4_desc,
      image: "/public/apps/l-assistant/p4.png",
    },
  ] satisfies Feature[];

  return (
    <div id="features" className="flex w-full flex-col items-center gap-6 px-6 py-14 md:px-10 md:py-25">
      <Badge variant="secondary" className="uppercase">
        { dict.apps.lassistant.features_mark }
      </Badge>
      <h2 className="text-center text-3xl leading-[1.1] font-medium tracking-tight sm:text-5xl">
        { dict.apps.lassistant.features_title_p1 }<div className="text-muted-foreground">{ dict.apps.lassistant.features_title_p2 }</div>
      </h2>
      <p className="mb-3 max-w-lg text-center leading-6 tracking-tight sm:text-xl lg:mb-8">
        { dict.apps.lassistant.features_comment }
      </p>
      <FeaturesCarousel features={features} className="block lg:hidden" />
      <FeaturesTabs features={features} className="hidden lg:block" />
    </div>
  );
}
