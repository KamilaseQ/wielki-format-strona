import { promises as fs } from "node:fs";
import path from "node:path";
import { parseBillboardsXml, type Carrier } from "@/features/carriers/data";
import { publishCarriersWithTrafficEstimates } from "@/features/carriers/traffic-estimates";
import { readCarriersXml } from "@/features/carriers/xml-loader";

export async function loadCarriers(): Promise<Carrier[]> {
  const carriers = publishCarriersWithTrafficEstimates(
    parseBillboardsXml(await readCarriersXml())
  );

  return Promise.all(
    carriers.map(async (carrier) => {
      if (!carrier.image || /^(https?:|data:|blob:)/i.test(carrier.image)) {
        return carrier;
      }

      const relativeImagePath = carrier.image
        .replace(/^\/+/, "")
        .replace(/^public[\\/]/, "");
      const imagePath = path.join(process.cwd(), "public", relativeImagePath);

      try {
        await fs.access(imagePath);
        return carrier;
      } catch {
        return { ...carrier, image: null };
      }
    })
  );
}
