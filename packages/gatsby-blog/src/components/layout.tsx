import React, { ReactNode } from "react"

export default function Layout({ children }:{children: ReactNode}) {
  return (
    <div className="my-0 mx-auto max-w-screen-md py-0 px-1">
      <h1>BLOG LAYOUT!</h1>
      <br/>
      <br/>
      {children}
    </div>
  )
}