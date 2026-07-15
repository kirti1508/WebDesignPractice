import { Link, usePathname } from 'expo-router';
type LinkDetail = { href: any, text: any, active?: boolean, handlerFunc?: () => void }

export default function NavLink(LinkDetail: LinkDetail) {
    const pathname = usePathname();
    const active = LinkDetail.href == pathname;
    const baseclass = "px-4 py-4 text-xs border-b-2 outline-none text-[13px]";
    const activeClass = "border-red-200 hover:bg-red-100 font-bold text-orange-500";
    const inactiveClass = "border-gray-200 hover:bg-gray-100 text-color-default";
    return (
        <>
            <Link 
            key={LinkDetail.text}
            href={LinkDetail.href}
            onPress={() => LinkDetail.handlerFunc?.()}
                className={`${baseclass} 
                ${active ? activeClass : inactiveClass}
                ${LinkDetail.href == "/marketwatch" && "lg:hidden"}
                `}>
                {LinkDetail.text}
            </Link>

        </>
    )
}