
import { withAuth } from "next-auth/middleware"

export default withAuth({
    pages: {
        signIn: "/", // Redirect to home on unauthenticated access
    },
})

export const config = { matcher: ["/dashboard/:path*"] }
