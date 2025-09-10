import type { PropsWithChildren } from 'react'

const Layout = ({ children }: PropsWithChildren<unknown>) => {
	return <main>{children}</main>
}

export default Layout
