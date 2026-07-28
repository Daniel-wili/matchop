import PublicFooter from "@/components/layout/PublicFooter";
import PublicNavbar from "@/components/layout/PublicNavbar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return(
        <>
            <PublicNavbar/>
            {children}
            <PublicFooter/>
        </>
    )
}