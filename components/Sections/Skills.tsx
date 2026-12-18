import React from 'react';
import {
  Braces,
  Database,
  LayoutTemplate,
  ServerCog,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SKILLS } from '../../constants';
import { SkillItem } from '../../types';

type SkillCategory = SkillItem['category'];

interface CategoryConfig {
  id: SkillCategory;
  label: string;
  icon: LucideIcon;
}

const CATEGORIES: CategoryConfig[] = [
  { id: 'language', label: 'Languages', icon: Braces },
  { id: 'frontend', label: 'Frontend', icon: LayoutTemplate },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
  { id: 'backend', label: 'Backend', icon: ServerCog },
  { id: 'database', label: 'Databases', icon: Database },
  { id: 'tool', label: 'Tools', icon: Wrench },
];

const getMonogram = (name: string) => {
  const parts = name.split(/[\s.-]+/).filter(Boolean);

  if (parts.length > 1) {
    return parts.map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  }

  return name.slice(0, 2).toUpperCase();
};

const SkillBadge: React.FC<{ skill: SkillItem }> = ({ skill }) => (
  <li className="group/skill inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1.5 transition-colors duration-200 hover:border-cyber-primary/35 hover:text-white">
    <div className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded bg-[#e8eeea] p-0.5">
      {skill.icon ? (
        <img
          src={skill.icon}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.classList.add('hidden');
            event.currentTarget.nextElementSibling?.classList.remove('hidden');
          }}
          className="h-full w-full object-contain"
        />
      ) : null}
      <span
        className={`${skill.icon ? 'hidden' : ''} font-tech text-[10px] font-bold text-[#07110c]`}
        aria-hidden="true"
      >
        {getMonogram(skill.name)}
      </span>
    </div>

    <span className="font-mono text-xs text-slate-300 transition-colors duration-200 group-hover/skill:text-white">
      {skill.name}
    </span>
  </li>
);

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 bg-[#070c09] py-20 md:py-24"
    >
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <span className="mb-3 block font-mono text-sm uppercase tracking-[0.3em] text-cyber-primary">
            03. Capabilities
          </span>
          <h2
            id="skills-heading"
            className="font-tech text-3xl font-bold tracking-wide text-white sm:text-4xl md:text-5xl"
          >
            TECH_<wbr />
            <span className="text-cyber-primary">ARSENAL</span>
          </h2>
          <p className="mt-3 max-w-xl font-mono text-sm leading-6 text-slate-400">
            Technologies I use to design, build, and ship software.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const categorySkills = SKILLS.filter(
              (skill) => skill.category === category.id
            );
            const CategoryIcon = category.icon;

            return (
              <div
                key={category.id}
                className="rounded-xl border border-white/[0.08] bg-[#0a110d]/70 p-5"
              >
                <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.07] pb-3">
                  <CategoryIcon
                    size={16}
                    strokeWidth={1.7}
                    className="text-cyber-primary"
                    aria-hidden="true"
                  />
                  <h3
                    id={`skill-category-${category.id}`}
                    className="font-tech text-lg font-bold tracking-wide text-slate-100"
                  >
                    {category.label}
                  </h3>
                </div>

                <ul
                  className="flex flex-wrap gap-2"
                  aria-labelledby={`skill-category-${category.id}`}
                >
                  {categorySkills.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
