import React, { ReactNode } from "react"

export default function Layout({ children }:{children: ReactNode}) {
  return (
    <div style={{ margin: `0 auto`, maxWidth: 650, padding: `0 1rem` }}>
      <h1>BLOG LAYOUT!</h1>
      <br/>
      <br/>
      {children}
    </div>
  )
}