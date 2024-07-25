import React, { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";

export const P = ({
  children, ...rest
}:DetailedHTMLProps<HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>
) => <p className="text-sm" {...rest} >{children}</p>

export const H1 = ({
  children, ...rest
}:DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) => <h1 className="text-3xl font-bold" {...rest} >{children}</h1>

export const H2 =({
  children, ...rest
}:DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) => <h2 className="text-2xl font-bold" {...rest} >{children}</h2>

export const H3 = ({
  children, ...rest
}:DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) => <h3 className="text-xl font-bold" {...rest} >{children}</h3>

export const H4 = ({
  children, ...rest
}:DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) => <h4 className="text-lg font-bold">{children}</h4>

export const H5 = ({
  children, ...rest
}:DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) => <h5 className="text-md font-bold">{children}</h5>

export const H6 = ({
  children, ...rest
}:DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>
) => <h6 className="text-sm font-bold">{children}</h6>