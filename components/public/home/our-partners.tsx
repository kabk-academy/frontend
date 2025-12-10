import Image from "next/image";
import Link from "next/link";

const partners = [
    {
        name: "ShamsiPour Technical and Vocational College",
        logo: "/partners/STVC.svg",
        href: "#"
    },
    {
        name: "National University of Skills",
        logo: "/partners/National_University_of_Skills.png",
        href: "#"
    },
    {
        name: "University of Tehran",
        logo: "/partners/University_of_Tehran_logo.svg",
        href: "#"
    },
    {
        name: "Amirkabir Scientific Association",
        logo: "/partners/mcs.png",
        href: "#"
    },
    {
        name: "Rahnema College",
        logo: "/partners/rahnema.png",
        href: "#"
    },
    {
        name: "CS50xIran",
        logo: "/partners/cs50xiran.png",
        href: "#"
    },
];

export function OurPartners() {
    return (
        <section className="flex flex-col gap-y-8" id="our-partners">
            <h2 className="text-3xl font-semibold">شرکای ما</h2>
            <div className="flex flex-col">
                <div className="flex flex-col justify-center">
                </div>
                <div className="flex flex-wrap justify-center gap-8">
                    {partners.map((partner, index) => (
                        <Link key={index} href={partner.href} className="flex items-center grayscale-25 hover:grayscale-0 hover:scale-105 duration-200  dark:bg-foreground/20 rounded-md px-4 py-2" target="_blank" rel="noopener noreferrer">
                            <Image
                                src={partner.logo}
                                alt={partner.name}
                                width={100}
                                height={100}
                                className="h-auto w-auto max-h-16 object-contain"
                            />
                            <span className="sr-only">{partner.name}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}   