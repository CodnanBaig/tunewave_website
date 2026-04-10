"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { type FormEvent, type ReactNode, useId, useMemo, useState } from "react";

import {
  careerApplyHero,
  careerFormCatalogSizes,
  careerFormFindUs,
  careerFormServices,
  careerJobs,
  careerRoleSelectOptions,
} from "@/lib/career-content";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_BACKDROP = "/figma/career/apply-hero-backdrop.webp";
const HERO_GRADIENT = "/figma/career/apply-hero-gradient.webp";

const inputClass =
  "w-full rounded-[18px] border border-[#bdc5d7] bg-white px-4 py-2.5 text-[15px] text-[#333333] placeholder:text-[#333333]/60 outline-none focus-visible:ring-2 focus-visible:ring-tw-teal/40";

function FormLabel({
  children,
  htmlFor,
  required,
}: {
  children: ReactNode;
  htmlFor: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex flex-wrap items-baseline gap-0.5 text-[19px] leading-[31px] text-white"
    >
      <span>{children}</span>
      {required ? <span className="text-red-600">*</span> : null}
    </label>
  );
}

function FieldGroup({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: (fieldId: string) => ReactNode;
}) {
  const id = useId();
  const fieldId = `${id}-field`;
  return (
    <div className="space-y-2">
      <FormLabel htmlFor={fieldId} required={required}>
        {label}
      </FormLabel>
      {children(fieldId)}
    </div>
  );
}

/**
 * Figma `0:24262` — Apply Now + long form. Hero layers exported from `0:24265`, `0:24268`.
 * `key` on the inner form remounts fields when `?job=` changes so the role field picks up the preset without syncing state in an effect.
 */
export function CareerApplyForm() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get("job");

  const presetJob = useMemo(() => careerJobs.find((j) => j.id === (jobId ?? "")), [jobId]);

  return <CareerApplyFormFields key={jobId ?? "default"} initialRole={presetJob?.title ?? ""} />;
}

function CareerApplyFormFields({ initialRole }: { initialRole: string }) {
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState(initialRole);
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [genre, setGenre] = useState("");
  const [distributor, setDistributor] = useState("");
  const [catalogSize, setCatalogSize] = useState("");
  const [service, setService] = useState("");
  const [intro, setIntro] = useState("");
  const [social1, setSocial1] = useState("");
  const [social2, setSocial2] = useState("");
  const [social3, setSocial3] = useState("");
  const [website, setWebsite] = useState("");
  const [findUs, setFindUs] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      `Role interest: ${role || "—"}`,
      `Full name: ${fullName}`,
      `Country / territory: ${country}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Primary genre: ${genre}`,
      `Current distributor: ${distributor || "—"}`,
      `Catalog size: ${catalogSize}`,
      `Services: ${service}`,
      `Introduction:\n${intro}`,
      `Social 1: ${social1 || "—"}`,
      `Social 2: ${social2 || "—"}`,
      `Social 3: ${social3 || "—"}`,
      `Website: ${website || "—"}`,
      `How did you find us: ${findUs}`,
    ];
    const body = lines.join("\n");
    const subject = `Career application${role ? ` — ${role}` : ""}`;
    window.location.href = `mailto:support@tunewave.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="relative isolate overflow-hidden pb-16 md:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-0 min-h-[560px]">
        <Image src={HERO_BACKDROP} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        <Image
          src={HERO_GRADIENT}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-95 mix-blend-soft-light"
        />
      </div>

      <div className="relative z-[1] mx-auto w-full max-w-[800px] px-5 pt-8 md:pt-12">
        <header className="text-center">
          <h1 className="figma-display text-[56px] leading-[50px] text-white md:text-[92px] md:leading-[82px]">
            {careerApplyHero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-[52rem] text-base font-normal leading-[25px] text-white">
            {careerApplyHero.line1}
          </p>
          <p className="mx-auto mt-2 max-w-[52rem] text-base font-normal leading-[25px] text-white">
            {careerApplyHero.line2}
          </p>
        </header>

        <div className="my-10 h-px w-full bg-white/25 md:my-12" aria-hidden />

        <form onSubmit={handleSubmit} className="space-y-6 md:space-y-7">
          <FieldGroup label="Full Name" required>
            {(id) => (
              <input
                id={id}
                name="fullName"
                required
                value={fullName}
                onChange={(ev) => setFullName(ev.target.value)}
                placeholder="e.g. Tunewave Media Group"
                autoComplete="name"
                className={inputClass}
              />
            )}
          </FieldGroup>

          <FieldGroup label="Role" required>
            {(id) => (
              <select
                id={id}
                name="role"
                required
                value={role}
                onChange={(ev) => setRole(ev.target.value)}
                className={cn(inputClass, "appearance-none bg-white pr-10")}
              >
                <option value="">Choose your role</option>
                {careerRoleSelectOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </FieldGroup>

          <FieldGroup label="Country / Territory" required>
            {(id) => (
              <input
                id={id}
                name="country"
                required
                value={country}
                onChange={(ev) => setCountry(ev.target.value)}
                placeholder="e.g. Australia"
                autoComplete="country-name"
                className={inputClass}
              />
            )}
          </FieldGroup>

          <FieldGroup label="Phone" required>
            {(id) => (
              <input
                id={id}
                name="phone"
                type="tel"
                required
                value={phone}
                onChange={(ev) => setPhone(ev.target.value)}
                placeholder="(201) 555-0123"
                autoComplete="tel"
                className={inputClass}
              />
            )}
          </FieldGroup>

          <FieldGroup label="Email Address" required>
            {(id) => (
              <input
                id={id}
                name="email"
                type="email"
                required
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                placeholder="e.g. email@domainname.com"
                autoComplete="email"
                className={inputClass}
              />
            )}
          </FieldGroup>

          <FieldGroup label="Primary Genre of Music" required>
            {(id) => (
              <input
                id={id}
                name="genre"
                required
                value={genre}
                onChange={(ev) => setGenre(ev.target.value)}
                placeholder="e.g. pop / easy-listening..."
                className={inputClass}
              />
            )}
          </FieldGroup>

          <FieldGroup label="Current Distributor (if any)" required={false}>
            {(id) => (
              <input
                id={id}
                name="distributor"
                value={distributor}
                onChange={(ev) => setDistributor(ev.target.value)}
                placeholder="e.g. ABC distributor"
                className={inputClass}
              />
            )}
          </FieldGroup>

          <FieldGroup label="Catalog Size" required>
            {(id) => (
              <select
                id={id}
                name="catalogSize"
                required
                value={catalogSize}
                onChange={(ev) => setCatalogSize(ev.target.value)}
                className={cn(inputClass, "appearance-none bg-white pr-10")}
              >
                <option value="">Choose an option</option>
                {careerFormCatalogSizes.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </FieldGroup>

          <FieldGroup label="Services" required>
            {(id) => (
              <select
                id={id}
                name="service"
                required
                value={service}
                onChange={(ev) => setService(ev.target.value)}
                className={cn(inputClass, "appearance-none bg-white pr-10")}
              >
                <option value="">Choose an option</option>
                {careerFormServices.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </FieldGroup>

          <FieldGroup label="Brief Introduction of You" required>
            {(id) => (
              <textarea
                id={id}
                name="intro"
                required
                rows={4}
                value={intro}
                onChange={(ev) => setIntro(ev.target.value)}
                placeholder="Tell us a bit about yourself! e.g. my label was established in 2014 / the best song I've ever produced is called xxx…"
                className={cn(inputClass, "min-h-[106px] resize-y py-3 leading-[21px]")}
              />
            )}
          </FieldGroup>

          <FieldGroup label="Social Media Accounts (maximum: 3 entries)" required>
            {(id) => (
              <input
                id={id}
                name="social1"
                required
                value={social1}
                onChange={(ev) => setSocial1(ev.target.value)}
                placeholder="e.g. https://instagram.com/tunewave/"
                className={inputClass}
              />
            )}
          </FieldGroup>

          <div className="space-y-2">
            <input
              name="social2"
              value={social2}
              onChange={(ev) => setSocial2(ev.target.value)}
              placeholder="e.g. https://facebook.com/tunewave"
              className={inputClass}
              aria-label="Social media URL 2"
            />
            <input
              name="social3"
              value={social3}
              onChange={(ev) => setSocial3(ev.target.value)}
              placeholder="e.g. https://www.youtube.com/@tunewave."
              className={inputClass}
              aria-label="Social media URL 3"
            />
          </div>

          <FieldGroup label="Your Website (if any)" required={false}>
            {(id) => (
              <input
                id={id}
                name="website"
                type="url"
                value={website}
                onChange={(ev) => setWebsite(ev.target.value)}
                placeholder="e.g. https://tunewave.com/"
                className={inputClass}
              />
            )}
          </FieldGroup>

          <FieldGroup label="How did you find us?" required>
            {(id) => (
              <select
                id={id}
                name="findUs"
                required
                value={findUs}
                onChange={(ev) => setFindUs(ev.target.value)}
                className={cn(inputClass, "appearance-none bg-white pr-10")}
              >
                <option value="">Choose an option</option>
                {careerFormFindUs.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            )}
          </FieldGroup>

          <div className="flex justify-center pt-4">
            <Button
              type="submit"
              variant="ghost"
              className={cn(
                "min-w-[250px] !h-[50px] rounded-full border-2 border-tw-teal bg-white px-10 text-[22px] font-semibold leading-[50px] text-[#3165d6] shadow-sm",
                "hover:bg-white/95 hover:text-[#3165d6]",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                "focus-visible:ring-0 focus-visible:ring-offset-0"
              )}
            >
              Send
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
