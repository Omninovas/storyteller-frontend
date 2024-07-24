import React from "react"
import { graphql } from "gatsby"
import { MDXProvider } from "@mdx-js/react"
import { Link } from "gatsby"
import type { PageProps } from "gatsby"

import Layout from "./layout"

const shortcodes = { Link } // Provide common components here

export default function PostTemplate({ data, children }:PageProps<Queries.PostTemplateQuery>) {
  return (
    <Layout>
      <h2>POST TEMPLATE</h2>
      <Link to="/">Back to Blog</Link>
      <h1>{data.mdx?.frontmatter?.title}</h1>
      <br/>
      <br/>
      <MDXProvider components={shortcodes}>
        {children}
      </MDXProvider>
    </Layout>
  )
}

export const query = graphql`
  query PostTemplate($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
      }
    }
  }
`