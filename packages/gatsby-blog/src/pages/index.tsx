import React from "react"
import { graphql, Link } from "gatsby"
import type { HeadFC, PageProps } from "gatsby"
import Layout from "../components/layout"


const IndexPage = ({data}:PageProps<Queries.IndexPageQuery>) =>{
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
function BlogRoll ({posts}:{posts:Queries.IndexPageQuery["allMdx"]["nodes"]}){
  if (posts.length > 0){
    return(
      <ul>
        {posts.map((post)=>(
          post.frontmatter && post.frontmatter.slug &&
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
  query IndexPage {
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
export default IndexPage;
export const Head: HeadFC = () => <title>Home Page</title>