"use client";

import { useRouter } from "next/navigation";

interface HeroCardProps {
  title: string;
  type: string;
  imageUrl: string;
  link: string;
  rotateClass?: string;
  openInNewTab?: boolean;
}

export default function HeroCard({ title, type, imageUrl, link, rotateClass, openInNewTab = true }: HeroCardProps) {
    const router = useRouter();

    const handleClick = () => {
        if (!link) return;
        if (openInNewTab) {
            window.open(link, "_blank");
        } else {
            router.push(link);
        }
    };

    return (
        <div onClick={handleClick}
        className={`
            relative
            w-[90vw] h-[65vw]              /* mobile: grande y proporcional */
            max-w-[420px]                  /* que no se pase de ancho */
            sm:w-[300px] sm:h-[400px]      /* tablets */
            md:w-[260px] md:h-[360px]      /* md: compactos para 3 columnas */
            lg:w-[320px] lg:h-[460px]      /* desktop */
            rounded-[2rem] overflow-hidden shadow-2xl cursor-pointer
            transition-transform duration-300 hover:-translate-y-3 hover:scale-[1.03]
            ${rotateClass}
        `}>
            <img src={imageUrl} alt={title} className="w-full h-full object-cover"/>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
          
            <div className="absolute bottom-8 left-0 right-0 px-2">
                <h3 className="text-white font-bold text-xl mb-1">{title}</h3>
                <p className="text-white text-base">{type}</p>
            </div>
        </div>
    );
  }
