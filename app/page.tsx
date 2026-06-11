import fs from "fs";
import path from "path";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Opening from "@/components/sections/Opening";
import MeetRaj from "@/components/sections/MeetRaj";
import Listening from "@/components/sections/Listening";
import Hearly from "@/components/sections/Hearly";
import Swift from "@/components/sections/Swift";
import Discovery from "@/components/sections/Discovery";
import Transformation from "@/components/sections/Transformation";
import Closing from "@/components/sections/Closing";

/** True when a real asset has been dropped into /public. */
const has = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));

export default function Home() {
  // The authenticity rule, enforced at render time: real files appear,
  // missing ones become intentional placeholders — never fabrications.
  const portraitSrc = has("raj/portrait.jpg") ? "/raj/portrait.jpg" : "/portrait.png";

  const listening = {
    curiosity: has("raj/curiosity.jpg"),
    certificate: has("ecell/certificate.jpg"),
    team: has("ecell/team.jpg"),
    field: [has("research/field-1.jpg"), has("research/field-2.jpg")],
    yumyoo: {
      splash: has("yumyoo/splash.png"),
      offers: has("yumyoo/offers.png"),
      payment: has("yumyoo/payment.png"),
    },
  };

  const hearly = {
    preview: has("hearly_preview.png"),
    settings: has("hearly/settings.png"),
    training: has("hearly/training.png"),
    empty: has("hearly/empty.png"),
  };

  const swiftScreens = [1, 2, 3]
    .map((n) => `swift/screen-${n}.png`)
    .filter(has)
    .map((p) => `/${p}`);

  const discovery = {
    rewardGraph: has("rl/reward-graph.png"),
    environment: has("rl/environment.png"),
  };

  const transformation = {
    before: has("transformation/before.jpg"),
    after: has("transformation/after.jpg"),
  };

  return (
    <SmoothScroll>
      <Navigation />
      <main className="relative">
        <Opening />
        <MeetRaj portraitSrc={portraitSrc} />
        <Listening assets={listening} />
        <Hearly assets={hearly} />
        <Swift screens={swiftScreens} />
        <Discovery assets={discovery} />
        <Transformation assets={transformation} />
        <Closing />
      </main>
    </SmoothScroll>
  );
}
