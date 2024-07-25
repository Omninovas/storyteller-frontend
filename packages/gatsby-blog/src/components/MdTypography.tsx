import React, { DetailedHTMLProps, HTMLAttributes } from "react";

type HeadingProps = DetailedHTMLProps<
  HTMLAttributes<HTMLHeadingElement>,
  HTMLHeadingElement
>;

export const P = ({
  children,
  ...rest
}: DetailedHTMLProps<
HTMLAttributes<HTMLParagraphElement>,
HTMLParagraphElement
>) => (
  <p className="text-sm" {...rest} >
    {children}
  </p>
);

export const H1 = ({ children, ...rest }: HeadingProps) => (
  <h1 className="text-3xl font-bold" {...rest}>
    {children}
  </h1>
);

export const H2 = ({ children, ...rest }: HeadingProps) => (
  <h2 className="text-2xl font-bold" {...rest}>
    {children}
  </h2>
);


export const H3 = ({ children, ...rest }: HeadingProps) => (
  <h3 className="text-xl font-bold" {...rest}>
    {children}
  </h3>
);

export const H4 = ({ children, ...rest }: HeadingProps) => (
  <h4 className="text-lg font-bold" {...rest}>
    {children}
  </h4>
);

export const H5 = ({ children, ...rest }: HeadingProps) => (
  <h5 className="text-md font-bold" {...rest}>
    {children}
  </h5>
);

export const H6 = ({ children, ...rest }: HeadingProps) => (
  <h6 className="text-sm font-bold" {...rest}>
    {children}
  </h6>
);