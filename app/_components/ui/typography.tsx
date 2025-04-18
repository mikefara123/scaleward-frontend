import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const variantMapping = {
  title_neutral: "h1",
  title_normal: "h1",
  title_01: "h2",
  title_02: "h3",
  title_03: "h4",
  title_04: "h5",
  title_05: "h6",
  body_s_regular: "p",
  body_s_bold: "p",
  body_m_regular: "p",
  body_m_bold: "p",
  body_l_regular: "p",
  body_l_bold: "p",
  link_m: "h6",
  link_m_underlined: "h6",
  link_s: "h6",
  link_s_underlined: "h6",
  label_l_regular: "h6",
  label_l_medium: "h6",
  label_l_bold: "h6",
  label_s_medium: "h6",
  label_s_bold: "h6",
  label_m_regular: "h6",
  label_m_medium: "h6",
  label_m_bold: "h6",
  label_s_medium_upper: "h6",
};

const typographyVariants = cva(`m-0 font-inter`, {
  variants: {
    variant: {
      title_neutral:
        "text-5xl lg:text-[5rem] leading[58px] lg:leading-none font-medium font-abcNormal",
      title_normal:
        "text-5xl lg:text-[5rem] leading[58px] lg:leading-none font-normal font-abcNormal",
      title_01:
        "text-[2rem] lg:text-[2.875rem] font-medium leading-[1.625] lg:leading-[52px] font-abcNormal",
      title_02:
        "text-[28px] lg:text-3xl font-medium leading-[34px] font-abcNormal",
      title_03: "text-2xl font-medium leading-[28px] font-abcNormal",
      title_04: "text-xl font-light leading-[1.2] font-abcNormal",
      title_05: "text-lg font-light leading-[22px] font-abcNormal",

      body_s_regular: "text-sm font-normal leading-[18px]",
      body_s_bold: "text-sm font-semibold leading-[18px]",
      body_m_regular: "text-base font-normal leading-snug",
      body_m_bold: "text-base font-semibold leading-snug",
      body_l_regular: "text-lg font-normal leading-[22px]",
      body_l_bold: "text-lg font-semibold leading-[22px]",

      link_m: "text-base font-medium leading-normal",
      link_m_underlined: "text-base font-medium leading-normal underline",
      link_s: "text-sm font-medium leading-[18px]",
      link_s_underlined: "text-sm font-medium leading-[18px] underline",

      label_l_regular: "text-sm font-normal leading-[18px]",
      label_l_medium: "text-sm font-medium leading-[18px]",
      label_l_bold: "text-sm font-semibold leading-[18px]",
      label_s_medium: "text-[0.6875rem] font-medium leading-[14px]",
      label_s_bold: "text-[0.6875rem] font-semibold leading-[14px]",

      label_m_regular: "text-sm font-normal leading-[18px]",
      label_m_medium: "text-sm font-medium leading-[18px]",
      label_m_bold: "text-sm font-semibold leading-[18px]",
      label_s_medium_upper:
        "text-[0.6875rem] font-medium leading-[14px] uppercase",
    },
  },
  defaultVariants: { variant: "body_m_regular" },
});

type TypographyElement = React.ElementRef<"h1">;

export interface TypographyProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType;
}

const Typography = React.forwardRef<TypographyElement, TypographyProps>(
  ({ className, variant = "body_m_regular", as, ...props }, ref) => {
    const Comp = as || (variant ? variantMapping[variant] : "p");
    return (
      <Comp
        className={cn(typographyVariants({ variant, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Typography.displayName = "Typography";

export { Typography, typographyVariants };
