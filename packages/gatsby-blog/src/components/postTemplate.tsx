import React from "react"
import { graphql } from "gatsby"
import { MDXProvider } from "@mdx-js/react"
import { Link } from "gatsby"
import type { PageProps } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

import Layout from "./layout"
import { Youtube } from "./Youtube"
import * as MdTypography from "./MdTypography";


const shortcodes = { Link, Youtube } // Provide common components here

export default function PostTemplate({ data, children }:PageProps<Queries.PostTemplateQuery>) {
  const post = data.mdx;
  const featuredImage = post?.frontmatter?.featuredImage?.childImageSharp?.gatsbyImageData && getImage(post.frontmatter.featuredImage.childImageSharp.gatsbyImageData);
  return (
    <Layout>
      <h2>POST TEMPLATE</h2>
      <Link to="/">Back to Blog</Link>
      <h1>{post?.frontmatter?.title}</h1>
      {featuredImage &&
        <GatsbyImage
          alt={`${post.frontmatter.title} featured image`}
          image={featuredImage}
        />
      }
      <br/>
      <br/>
      <br/>
      <h4>POST MD 👇</h4>
      <div className="mdx-styles">
        <MDXProvider components={{
          // Map HTML element tag to React component
          h1: MdTypography.H1,
          h2: MdTypography.H2,
          h3: MdTypography.H3,
          h4: MdTypography.H4,
          h5: MdTypography.H5,
          h6: MdTypography.H6,
          p: MdTypography.P,
          ...shortcodes
        }}>
          {children}
        </MDXProvider>
        {/* <MDXProvider components={shortcodes}>
          {children}
        </MDXProvider> */}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query PostTemplate($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        featuredImage{
          childImageSharp {
            gatsbyImageData(
              width: 800
              placeholder: BLURRED
            )
          }
        }
      }
    }
  }
`