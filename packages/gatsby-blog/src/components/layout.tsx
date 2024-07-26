import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { useStaticQuery, graphql, Link } from "gatsby";
import React, { ReactNode } from "react";
import SocialIcons from "./SocialIcons";

export default function Layout({ children }: { children: ReactNode }) {
  const data = useStaticQuery(graphql`
    query {
      logo: file(relativePath: { eq: "Storyteller-Logo.png" }) {
        childImageSharp {
          gatsbyImageData(width: 200, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
        }
      }
    }
  `);

  const logoImage = getImage(data.logo);

  return (
    <div className="font-sans">
      <div className="bg-panel">
        <div className="mx-auto max-w-screen-xl py-3 px-4 flex">
          <div className="grow">
            <Link to="/">{logoImage && <GatsbyImage image={logoImage} alt="Logo" />}</Link>
          </div>
          <SocialIcons />
        </div>
      </div>
      <div className="mx-auto max-w-screen-xl px-4 mt-4 md:mt-6">
      {children}
      </div>
    </div>
    
  );
}