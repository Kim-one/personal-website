import {CaseStudySection} from "@/components/CaseStudySection";

const techStack = [
    'React', 'Vite', 'TailwindCSS', 'TypeScript', 'Web3Forms',
]
// React, Vite, Tailwind CSS, JavaScript, Web3Forms

export const Millennialdesigns = () => {
    return (
        <div className={'py-space-md space-y-space-xl lg:py-space-2xl lg:space-y-space-2xl'}>
            <CaseStudySection index={'01'} label={'Overview'} title={'Overview'}>
                <p className={'text-body-md font-body-md text-on-surface-variant leading-relaxed'}>
                    Designed and developed a responsive website for Millennial Designs, focusing on creating a polished
                    online presence that showcases the business&#39;s services and residential and commercial projects.
                    Built with React, Vite, and Tailwind CSS, the website features a modern, luxury-inspired design,
                    intuitive navigation, project galleries, and a contact form to help potential clients explore
                    services and make inquiries.
                </p>
            </CaseStudySection>
            <CaseStudySection index={'02'} label={'My Role'} title={'Contributions'}>
                <p className={'text-body-md font-body-md text-on-surface-variant leading-relaxed'}>I functioned as the sole developer for the website</p>
                <p className={'text-body-md font-body-md text-on-surface-variant leading-relaxed'}>A few of me responsibilities include:</p>
                <ul className={'list-disc pl-12 border-l-4 border-l-amber-300 rounded-l-2xl text-body-md font-body-md text-on-surface-variant leading-relaxed'}>
                    <li>Applied consistent styling, typography, animations, and visual elements to reflect the brand&#39;s identity.</li>
                    <li>Designed and implemented responsive layouts with a focus on usability across desktop and mobile devices.</li>
                    <li>Developed reusable UI components and interactive elements.</li>
                    <li>Created project showcase sections for residential and commercial work.</li>
                    <li>Integrated a contact form using Web3Forms to support client inquiries.</li>
                </ul>
            </CaseStudySection>
            <CaseStudySection index={'03'} label={'Tech Stack'} title={'Technologies Used'}>
                <div className={'grid grid-cols-1 sm:grid-cols-3 gap-3'}>
                    {techStack.map((techStack) => (
                        <div key={techStack} className={'rounded-lg px-space-lg py-space-sm bg-background font-label-sm text-label-sm shadow-sm'}>
                            {techStack}
                        </div>
                    ))}
                </div>
            </CaseStudySection>
            <CaseStudySection index={'04'} label={'Reflections'} title={'What I learned'}>
                <p className={'text-body-md font-body-md text-on-surface-variant leading-relaxed'}>

                </p>
            </CaseStudySection>
        </div>
    )
}