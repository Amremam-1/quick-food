import Image from "next/image"
import Link from "next/link"
import logo from "../../images/logo.png"

const Logo = () => {
  return (
    <Link href={"/"} className="flex items-center gap-0.5 group">
      <div className="relative w-12 h-12 group-hover:scale-110 hoverEffect">
        <Image
          src={logo}
          alt="quickFood logo"
          className="object-cover"
          priority
        />
      </div>

      <span className="font-bold text-2xl text-foreground tracking-tight">
        Quick <span className="text-primary">Food</span>
      </span>
    </Link>
  )
}

export default Logo
