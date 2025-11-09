import { Menu } from "lucide-react"

function Navbar() {
    return (
        <div>
            {/* Mobile view */}
            <div className="flex md:hidden items-center justify-end px-8 py-4">
                <Menu />
            </div>
            {/* Desktop view*/}
            <nav className="px-8 py-4">
                <ul className="hidden md:flex items-center justify-end gap-8 text-xl font-semibold">
                    <li>Works</li>
                    <li>Blog</li>
                    <li>Contact</li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar