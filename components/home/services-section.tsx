import { SectionWave } from "@/components/home/section-wave";
import { ServiceCard } from "@/components/home/service-card";
import { serviceRows } from "@/lib/home-content";

export function ServicesSection() {
  return (
    <section id="services" className="relative px-4 pb-20 pt-[120px] md:px-6 md:pb-[80px] md:pt-[150px]">
      <SectionWave />
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-14 mt-8 text-center md:mb-20 md:mt-12">
          <h2 className="figma-display px-2 text-4xl leading-tight text-white sm:text-5xl md:text-[64px] md:leading-[64px] lg:text-[80px] lg:leading-[80px]">
            What we do
          </h2>
          <p className="mt-[14px] text-xl font-medium leading-[28.8px] text-white md:text-2xl">
            Here to grow together with your creative journey.
          </p>
        </div>

        <div className="flex flex-col gap-[14px] md:gap-[17px]">
          {serviceRows.map((row, rowIndex) => (
            <div key={`service-row-${rowIndex + 1}`} className="flex flex-wrap justify-center gap-0">
              {row.map((service) => (
                <div
                  key={`${service.title[0]}-${service.title[1]}`}
                  className="flex w-full justify-center px-2 py-2 md:w-[426px] md:px-5 md:py-5"
                >
                  <ServiceCard {...service} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
