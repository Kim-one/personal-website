'use client';
import { useRef, useState } from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight} from 'lucide-react';

const decks = [
    {
        id: 'clarke-and-calm',
        number: '01',
        title: 'Clarke & Calm',
        category: 'Website Design · UX/UI',
        description:
            'A mobile spa built around a warm visual identity, intuitive service discovery and a guided booking experience.',
        embedUrl:
            'https://www.canva.com/design/DAHfa1bIv0A/M7sPL0WmRgfMM3H5gVYiMw/view?embed',
        link: 'https://www.canva.com/design/DAHfa1bIv0A/M7sPL0WmRgfMM3H5gVYiMw/view',
    },
    {
        id: 'millennial-designs',
        number: '02',
        title: 'Millennial Designs',
        category: 'Website Design · UX/UI',
        description:
            'A secondary exploration focused on editorial pacing, typography hierarchy, and mobile booking conversion.',
        embedUrl:
            'https://www.canva.com/design/DAHfasHMb-c/QcFLy6BEkGlqvJQQY39u3A/view?embed',
        link: 'https://www.canva.com/design/DAHfasHMb-c/QcFLy6BEkGlqvJQQY39u3A/view',
    },
    {
        id: 'explore',
        number: '03',
        title: '876 Explore',
        category: 'Website Design · UX/UI',
        description:
            'A secondary exploration focused on editorial pacing, typography hierarchy, and mobile booking conversion.',
        embedUrl:
            'https://www.canva.com/design/DAHfa94CbI4/LLsBBRBxwAck8qpFE0Q4XA/view?embed',
        link: 'https://www.canva.com/design/DAHfa94CbI4/LLsBBRBxwAck8qpFE0Q4XA/view',
    },
];

export function DesignDecks() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const scrollToIndex = (index: number) => {
        const clamped = Math.max(0, Math.min(index, decks.length - 1));
        setActiveIndex(clamped);
        const container = trackRef.current;
        if(!container) return;
        const child = container.children[clamped] as HTMLElement | undefined;
        child?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }

    const handleScroll = () => {
        const container = trackRef.current;

        if(!container) return;
        const children = Array.from(container.children) as HTMLElement[];
        if(!children) return;

        const containerLeft = container.getBoundingClientRect().left;
        let closestIndex = 0
        let closestDist = Infinity;

        children.forEach((child, idx) => {
            const dist = Math.abs(child.getBoundingClientRect().left - containerLeft);
            if(dist < closestDist) {
                closestDist = dist;
                closestIndex = idx;
            }
        })

        setActiveIndex(closestIndex);
    }

    return (
        <section className={'pt-space-xl space-y-4'}>
            <div className={'flex justify-between'}>
                <div className={'relative flex gap-1.5 items-center'}>
                    <p className={'text-primary text-code-sm font-code-sm uppercase font-bold'}>02 / Design Decks</p>
                    <div className={'bg-outline-variant w-8 h-[1px] '}></div>
                    <p className={'text-secondary text-code-sm'}>
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(decks.length).padStart(2, '0')}
                    </p>
                </div>
                <div className={'flex gap-2'}>
                    <button type={"button"}
                            onClick={() => scrollToIndex(activeIndex - 1)}
                            disabled={activeIndex === 0}
                            className={'flex items-center justify-center rounded-full w-5 h-5 border border-surface-container-highest bg-surface text-on-surface disabled:opacity-35 hover:border-primary transition-colors cursor-pointer disabled:cursor-not-allowed'}>
                        <ChevronLeft size={16} />
                    </button>
                    <button type={'button'}
                            onClick={() => scrollToIndex(activeIndex + 1)}
                            disabled={activeIndex === decks.length - 1}
                            className={'flex items-center justify-center rounded-full w-5 h-5 border border-surface-container-highest bg-surface text-on-surface disabled:opacity-35 hover:border-primary transition-colors cursor-pointer disabled:cursor-not-allowed'}>
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
            <div ref={trackRef}
                 onScroll={handleScroll}
                 className={'flex gap-space-lg overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'}>
                {decks.map((deck) => (
                    <article key={deck.id}
                             className={'snap-start shrink-0 w-full md:w-[78%] lg:w-[68%] rounded-xl border border-surface-container-highest bg-surface-container/40 overflow-hidden shadow-sm'}>
                        <div className={'w-full overflow-hidden bg-surface-container'}>
                            <iframe src={deck.embedUrl}
                                    title={deck.title}
                                    className={'aspect-video border-0'}
                                    loading={'lazy'}
                                    allowFullScreen={true}
                                    allow={'fullscreen'}
                            />
                        </div>
                        <div className={'p-4 flex flex-col gap-2 sm:flex-row sm:justify-between'}>
                            <div className={'space-y-0.5 min-w-0'}>
                                <div className={'flex items-center gap-2 text-code-sm font-code-sm text-secondary'}>
                                    <span className={'text-primary font-bold'}>{deck.number}</span>
                                    <span>{'\u00B7'}</span>
                                    <span>{deck.category}</span>
                                </div>
                                <p className={'font-label-md text-body-md font-bold text-on-surface truncate '}>
                                    {deck.title}</p>
                            </div>
                            <a href={deck.link} target={'_blank'}
                               rel={'noopener noreferrer '}
                               className={'inline-flex items-center gap-1 text-label-md font-label-md text-on-surface hover:text-primary transition-colors '}>
                                Open in canva
                                <ArrowUpRight size={14}/>
                            </a>
                        </div>
                    </article>
                ))}
            </div>
            <div className={'flex gap-2'}>
                {decks.map((deck, index) => (
                    <button key={deck.id}
                            type={'button'}
                            onClick={() => scrollToIndex(index)}
                            className={`rounded-full h-1.5
                             ${index === activeIndex 
                                ? 'bg-primary w-6' 
                                : 'bg-outline-variant hover:bg-on-surface-variant w-1.5'}`}>

                    </button>
                ))}
            </div>
        </section>
    )
}