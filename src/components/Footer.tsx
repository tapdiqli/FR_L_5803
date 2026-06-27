import React from "react";
import Link from "next/link";
import Image from "next/image";

const REGULATORY_SIGNS = [
  {
    href: "https://www.gamcare.org.uk/",
    src: "/signs/gamcare.png",
    alt: "GamCare",
    width: 120,
    height: 40,
  },
  {
    href: "https://anj.fr/",
    src: "/signs/anj.png",
    alt: "ANJ — Autorité Nationale des Jeux",
    width: 140,
    height: 48,
  },
  {
    href: "https://www.gordonmoody.org.uk/",
    src: "/signs/gordon-moody.png",
    alt: "Gordon Moody",
    width: 160,
    height: 48,
  },
  {
    href: "https://www.begambleaware.org/",
    src: "/signs/begambleaware.png",
    alt: "BeGambleAware",
    width: 180,
    height: 40,
  },
  {
    href: "https://mediateurdesjeuxenligne.fr/",
    src: "/signs/mediateur-des-jeux.png",
    alt: "Médiateur des Jeux",
    width: 180,
    height: 48,
  },
];

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#07030a] pt-16 pb-8 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="w-44 h-14  flex items-center justify-center p-1.5">
                <Image src="/logo.png" alt="Logo Victoresse" width={176} height={64} className="object-contain" />
              </div>
            </Link>
            <p className="font-space text-gray-400 text-sm leading-relaxed max-w-md mb-6">
              Votre guide de confiance pour les paris sportifs en France. Comparatifs, bonus exclusifs et avis d&apos;experts sur les meilleurs opérateurs agréés ANJ.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-red-500/30 flex items-center justify-center text-red-400 font-syne font-bold text-lg">
                18+
              </div>
              <p className="font-space text-xs text-gray-500 max-w-[200px]">
                Réservé aux majeurs. Jouez de manière responsable. Conditions générales applicables.
              </p>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h4 className="font-syne font-bold text-white mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-3 font-space text-sm text-gray-400">
              <li><Link href="/meilleurs-sites" className="hover:text-[var(--cyan)] transition-colors">Meilleurs Sites</Link></li>
              <li><Link href="/avantages" className="hover:text-[var(--cyan)] transition-colors">Nos Avantages</Link></li>
              <li><Link href="/comment-parier" className="hover:text-[var(--cyan)] transition-colors">Comment Parier</Link></li>
              <li><Link href="/avis" className="hover:text-[var(--cyan)] transition-colors">Avis Parieurs</Link></li>
              <li><Link href="/faq" className="hover:text-[var(--cyan)] transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h4 className="font-syne font-bold text-white mb-6 uppercase tracking-widest text-sm">Légal</h4>
            <ul className="space-y-3 font-space text-sm text-gray-400">
              <li><Link href="/legal" className="hover:text-[var(--magenta)] transition-colors">Légal</Link></li>
              <li><Link href="/terms" className="hover:text-[var(--magenta)] transition-colors">Conditions Générales</Link></li>
              <li><Link href="/privacy" className="hover:text-[var(--magenta)] transition-colors">Politique de Confidentialité</Link></li>
              <li><Link href="/cookies" className="hover:text-[var(--magenta)] transition-colors">Politique Cookies</Link></li>
              <li><Link href="/jeu-responsable" className="hover:text-[var(--magenta)] transition-colors">Jeu Responsable</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 pb-8">
          <h4 className="font-syne font-bold text-white mb-5 uppercase tracking-widest text-sm text-center">
            Jeu responsable
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            {REGULATORY_SIGNS.map((sign) => (
              <Link
                key={sign.href}
                href={sign.href}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <Image
                  src={sign.src}
                  alt={sign.alt}
                  width={sign.width}
                  height={sign.height}
                  className="h-10 md:h-12 w-auto object-contain"
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-space text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Victoresse. Tous droits réservés.
          </p>
          <p className="font-space text-xs text-gray-600 text-center md:text-right max-w-xl">
            Ce site fournit des informations et des comparatifs sur les opérateurs de paris sportifs agréés en France. Nous pouvons recevoir une rémunération de la part des partenaires présentés.
          </p>
        </div>
      </div>
    </footer>
  );
};
