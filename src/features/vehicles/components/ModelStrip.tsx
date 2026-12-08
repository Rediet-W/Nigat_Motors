import { ROUTES } from "@/constants/routes";
import { Eyebrow, ScrollRail, Section, TextLink } from "@/components/ui";
import { Link } from "@/i18n/Link";
import { getI18n } from "@/i18n/server";
import { getFeaturedVehicles, vehicleName } from "../data/vehicles";
import { VehicleImage } from "./VehicleImage";

/**
 * Home page model strip: large, horizontally scrolling photos with the model
 * name only, advancing on its own (pauses on hover or touch). Specs, prices
 * and details live on the Vehicles pages. Models without an official photo
 * yet are left out here (they still appear on the Vehicles page) so the strip
 * stays photo-led.
 */
export async function ModelStrip() {
  const { locale, t } = await getI18n();
  const vehicles = getFeaturedVehicles().filter((vehicle) => vehicle.images.length > 0);

  return (
    <Section tone="paper" className="overflow-hidden">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <Eyebrow>{t.vehicles.featured.eyebrow}</Eyebrow>
        <TextLink href={ROUTES.vehicles}>{t.vehicles.featured.viewAll}</TextLink>
      </div>
      <ScrollRail label={t.vehicles.featured.eyebrow} autoPlay={4500}>
        {vehicles.map((vehicle) => (
          <li key={vehicle.slug} className="w-[82%] shrink-0 snap-start sm:w-[60%] lg:w-[44%]">
            <Link href={ROUTES.vehicle(vehicle.slug)} className="group block">
              <VehicleImage
                vehicle={vehicle}
                locale={locale}
                sizes="(min-width: 1024px) 44vw, (min-width: 640px) 60vw, 82vw"
                className="aspect-[4/3] transition-transform duration-700 ease-drive group-hover:scale-[1.02]"
              />
              <h2 className="type-h3 mt-5 transition-colors duration-500 group-hover:text-accent">
                {vehicleName(vehicle)}
              </h2>
            </Link>
          </li>
        ))}
      </ScrollRail>
    </Section>
  );
}
