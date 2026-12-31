import React from "react";
import { skills } from "../util/Skills";

const middleIndex = Math.ceil(skills.length / 2);
const skillRows = [
  { id: "forward", items: skills.slice(0, middleIndex), animation: "animate-marquee" },
  { id: "reverse", items: skills.slice(middleIndex), animation: "animate-marquee-reverse" },
];

const SkillList = ({ items, isDuplicate = false }) => (
  <ul
    aria-hidden={isDuplicate}
    className={`flex shrink-0 gap-2 pr-2 ${isDuplicate ? "motion-reduce:hidden" : ""}`}
  >
    {items.map((skill) => (
      <li
        key={skill.id}
        className="shrink-0 whitespace-nowrap rounded-lg border border-primary/10 bg-primary/5 px-3 py-1.5 text-xs font-medium uppercase tracking-wide text-primary/70 transition-colors hover:border-cyan-500/30"
      >
        {skill.name}
      </li>
    ))}
  </ul>
);

const SkillsMarquee = () => (
  <div className="marquee-fade space-y-2 overflow-hidden motion-reduce:overflow-x-auto">
    {skillRows.map(({ id, items, animation }) => (
      <div
        key={id}
        className={`flex w-max ${animation} hover:[animation-play-state:paused] motion-reduce:animate-none`}
      >
        <SkillList items={items} />
        <SkillList items={items} isDuplicate />
      </div>
    ))}
  </div>
);

export default SkillsMarquee;
