import Image from "next/image";
import Link from "next/link";
import { AppStoreButtons } from "./AppStoreButtons";
import { Section } from "./ui/Section";
import { Container } from "./ui/Container";

type BannerCardProps = {
  bgColor?: string;
  badgeBg?: string;
  badgeColor?: string;
  badgeText?: string;
  heading?: string;
  text?: string;
  subtext?: string;
  image: string;
  white?: boolean;
  appleHref?: string;
  googleHref?: string;
};

export function BannerCard({
  bgColor = "bg-primary",
  badgeBg = "bg-surface",
  badgeColor = "text-primary",
  badgeText = "Earn up to 22% returns",
  heading = "Safe And Effortless Investment",
  text = "You determine how much and when to invest.",
  subtext,
  image,
  white = false,
  appleHref = "https://apps.apple.com/us/app/parivest/id1604783661",
  googleHref = "https://play.google.com/store/apps/details?id=com.parivest.app",
}: BannerCardProps) {
  return (
    <Container>
      <div
        className={`flex mt-8 flex-col lg:flex-row rounded-[24px] sm:rounded-[40px] lg:rounded-[65px] ${bgColor} w-full px-4 sm:px-10 lg:pl-[70px] pt-[32px] sm:pt-[40px] lg:pt-[43px] gap-6 sm:gap-8 lg:gap-4`}
        style={{ minHeight: 405 }}
      >
        <div className="flex flex-col justify-between lg:w-1/2">
          <div>
            {/* Badge — inline, matches .eyebrow-tag token usage */}
            <span
              className={[
                "inline-flex items-center rounded-full px-[12px] py-[6px]",
                "text-[13px] font-bold",
                badgeBg,
                badgeColor,
              ].join(" ")}
            >
              {badgeText}
            </span>

            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[42px] text-primary-ink sm:text-[40px] sm:leading-[52px] lg:text-[48px] lg:leading-[60px]">
              {heading}
            </h2>

            <p className="mt-3 max-w-[400px] text-[14px] font-medium text-primary-ink/80 sm:text-[16px]">
              {text}
              {subtext ? (
                <>
                  <br />
                  {subtext}
                </>
              ) : null}
            </p>

            <div className="mt-4 mb-4 flex flex-wrap gap-4">
              <AppStoreButtons compact />
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-center lg:mt-0 lg:w-1/2">
          <Image
            src={image}
            alt=""
            width={377}
            height={405}
            className="w-[250px] object-contain sm:w-[300px] lg:w-[377px]"
          />
        </div>
      </div>
    </Container>
  );
}
