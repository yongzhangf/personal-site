// import { Nav } from "@/components/hero/nav";
import Image from "next/image";
import Link from "next/link";
import { Package } from 'lucide-react';
import { Dictionary } from "@/lib/dictionaries";
import { BackgroundBlur } from "@/components/ui/background-blur";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { WindowsIcon } from '@/components/ui/icons/brands';

export async function Hero(dict: Dictionary) {

  return (
    <div className="z-1 grid w-full place-items-center p-8">
      <BackgroundBlur className="-top-40 md:top-0">
        <div className="pointer-events-none absolute top-0 left-0 -z-10 h-full w-full bg-cover bg-center bg-no-repeat bg-[url('/public/apps/l-assistant/wavy-lines.svg')]" />
      </BackgroundBlur>

      <div className="w-full flex flex-row flex-wrap items-start justify-between xl:flex-nowrap">
        <div className="mt-16 flex flex-col items-center gap-6 xl:w-1/2">
          <Pill>
            <p className="text-muted-foreground px-2 text-xs font-medium sm:border-l sm:text-sm">
              { dict.apps.lassistant.product_slogan_p1 } <span className="text-foreground">{ dict.apps.lassistant.product_slogan_p2 }</span> { dict.apps.lassistant.product_slogan_p3 }
            </p>
          </Pill>
          <div className="flex items-center">
            <Image className="object-cover mr-5" src="/public/apps/l-assistant/logo.png" alt="Plum Blossoms" width={72} height={72} />
            <h1 className="text-center text-2xl leading-[1.1] font-medium tracking-tight sm:text-6xl">Plum Blossoms</h1>
          </div>
          <span className="text-muted-foreground block text-2xl chinese-fixed-font">宝剑锋从磨砺出，梅花香自苦寒来</span>
          <p className="max-w-lg text-center leading-6 tracking-tight sm:text-xl">
            { dict.apps.lassistant.product_comment }
          </p>
          <div className="w-full flex items-center justify-evenly mt-35">
            <Button className="justify-between" size="lg" asChild>
              <div>
                <WindowsIcon className="h-4 w-4 mr-3" />
                <Link href="https://7move7naaiwsngo7.public.blob.vercel-storage.com/plumblossoms-1.0.0-msi.exe">{dict.apps.lassistant.product_download} MSI</Link>
              </div>
            </Button>
            <Button className="justify-between" size="lg" asChild>
              <div>
                <Package className="h-[1.2rem] w-[1.2rem]  mr-3" />
                <Link href="https://7move7naaiwsngo7.public.blob.vercel-storage.com/Plum%20Blossoms-1.0.0-win.zip">{dict.apps.lassistant.product_download} ZIP</Link>
              </div>
            </Button>
          </div>
        </div>
        <div className="relative xl:w-1/2">
          <Image style={{ objectFit: "cover" }} className="object-cover rounded-lg shadow-xl transform rotate-2 z-10" src="/public/apps/l-assistant/p4.png" alt="Plum Blossoms" width={512} height={350} />
          <Image style={{ objectFit: "cover" }} className="object-cover rounded-lg shadow-xl transform -rotate-3 -translate-y-3 -translate-x-3 z-20 -mt-50 ml-25" src="/public/apps/l-assistant/p3.png" alt="Plum Blossoms" width={512} height={350} />
        </div>
      </div>

    </div>
  );
}