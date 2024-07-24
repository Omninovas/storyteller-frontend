import React from "react"
import { graphql, Link } from "gatsby"
import type { HeadFC } from "gatsby"
import Layout from "../components/layout"


export default function IndexPage({ data }:{data:any}) {
  console.log(data)
  return(
    <Layout>
      <h1>Welcome to the Story Teller Blog</h1>
      <br/>
      <br/>
      <h2>Blog Posts (MDX)</h2>
      {data.allMdx.nodes 
        ? <BlogRoll posts={data.allMdx.nodes} />
        : <p>failed loading blog posts</p>
      }
    </Layout>
  )
}
function BlogRoll ({posts}:{posts:any}){
  if (posts.length > 0){
    return(
      <ul>
        {posts.map((post:any)=>(
          <li key={post.id}>
            <Link to={post.frontmatter.slug}>{post.frontmatter.title}</Link>
          </li>
        ))}
      </ul>
    );
  }
  return <p>There are no Posts!</p>
}

export const query = graphql`
  query {
      allMdx {
        nodes {
          id
          frontmatter {
            title
            slug
            date(formatString: "MMMM DD, YYYY")
          }
          internal {
            contentFilePath
          }
        }
      }
    }
  `

export const Head: HeadFC = () => <title>Home Page</title>