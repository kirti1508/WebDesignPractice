import { Link } from "expo-router";

const navItems = [
    {
        label: "Dashboard",
        href: "/",
    },
    {
        label: "Orders",
        href: "/orders",
    },
    {
        label: "Holdings",
        href: "/holdings",
    },
    {
        label: "Positions",
        href: "/positions",
    },
    {
        label: "Funds",
        href: "/funds",
    },
];

export default function Navigation() {

    return (
        <>
            <nav className="hidden lg:flex items-center gap-8">

                {navItems.map(item => (

                    <Link
                        key={item.href}
                        href="/"
                        className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors"
                    >
                        {item.label}
                    </Link>

                ))}

            </nav>
        </>
    )
}