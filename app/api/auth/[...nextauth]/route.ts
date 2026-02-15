
import NextAuth, { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { supabase } from "@/lib/supabase"

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
    ],
    callbacks: {
        async signIn({ user }) {
            if (!user.email) return false

            try {
                const { data, error } = await supabase
                    .from('whitelist')
                    .select('email')
                    .eq('email', user.email)
                    .single()

                if (error || !data) {
                    console.error("User not whitelisted:", user.email)
                    // Redirect strictly to unauthorized page
                    // This path is relative to the BASE_URL
                    return "/unauthorized"
                }

                return true
            } catch (err) {
                console.error("Supabase error:", err)
                return "/unauthorized"
            }
        },
    },
    pages: {
        signIn: "/",
        error: "/unauthorized",
    },
    secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
