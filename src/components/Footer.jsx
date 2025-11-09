import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

const Footer = () => {
    return (
        <div className="sticky bottom-0 bg-[#21243D] text-white text-center py-10 space-y-2">
            <div className="flex items-center justify-center gap-12">
                <Facebook />
                <Instagram />
                <Twitter />
                <Linkedin />
            </div>
            <p className="text-sm font-bold">Copyright ©2020 All rights reserved </p>
        </div>
    )
}

export default Footer
