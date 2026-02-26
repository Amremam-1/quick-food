import { NAV_LINKS } from "@/constants/data"
import Container from "./Container"
import Logo from "./Logo"
import Link from "next/link"

const Header = () => {
  return (
    <div>
      {/* Main Header hidden when scrolling */}
      <header
        className="sticky top-0 z-40 w-full border-b bg-background/60 
      backdrop-blur-md supports-backdrop-filter:bg-background/60"
      >
        <Container className="flex items-center justify-between h-24">
          {/* Logo */}
          <Logo />
          {/* navigations */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                href={link.href}
                key={link.label}
                className="relative text-sm font-semibold text-foreground
                 hover:text-primary hoverEffect uppercase tracking-wide group"
              >
                {link.label}

                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full hoverEffect" />
              </Link>
            ))}
          </div>
          {/* icons */}
          <div>
            <div className="flex items-center gap-3">
              <Link href={"/auth/signin"}>
                <button
                  className="border border-primary 
                  rounded-full px-5 py-2.5 text-xs font-medium relative overflow-hidden group"
                >
                  <span className="z-10 text-primary group-hover:text-primary-foreground hoverEffect relative">
                    Sign In
                  </span>

                  <span
                    className="absolute inset-0 bg-primary 
                    -translate-y-full group-hover:translate-y-0 hoverEffect"
                  />
                </button>
              </Link>

              <Link href={"/auth/signup"}>
                <button
                  className="border border-primary 
                  rounded-full px-5 py-2.5 text-xs font-medium relative overflow-hidden group"
                >
                  <span className="z-10 text-background group-hover:text-primary hoverEffect relative">
                    Sign Up
                  </span>

                  <span
                    className="absolute inset-0 bg-primary 
                    translate-y-0 group-hover:translate-y-full hoverEffect"
                  />
                </button>
              </Link>
            </div>
          </div>
        </Container>
      </header>
      {/* Stacky Header diplay when scrolling */}
      {/* Mobile Header */}
      {/* search model */}
    </div>
  )
}

export default Header
