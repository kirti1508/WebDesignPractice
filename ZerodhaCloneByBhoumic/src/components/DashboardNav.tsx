import { Link, usePathname } from 'expo-router';
// type urlName = {href : any, name: any}
// export default function DashboardNav(urlName : urlName) {
export default function DashboardNav() {
    const urlName = [
                {href: "/", name: "Dashboard"},
                {href: "/dashboard/screener", name: "Screener"},
            ]
    const pathname = usePathname();
    const activeClass = "border-b-2 border-orange-500 pb-3 px-2 text-xs font-semibold text-orange-500";
    const inactiveClass = "border-b-2 border-transparent pb-3 px-2 text-xs font-medium text-gray-500 hover:border-orange-300 hover:text-orange-500";
    return (<>
        <div className="border-b border-gray-200">
            <nav className="flex gap-6">
                <Link href={"/"} 
                    className={"/" == pathname ? activeClass : inactiveClass}>
                    Dashboard
                </Link>

                <Link href={"/dashboard/screener"}
                    className={"/dashboard/screener" == pathname ? activeClass : inactiveClass}>
                    Screener
                </Link>
            </nav>
        </div>
    </>)
}