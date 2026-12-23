import Image from 'next/image';
import { Layers } from 'lucide-react';
import { SectionHeading } from '@/components/reveal';
import styles from './skills.module.css';

const skills = [
  ['Java', 'Java-Dark.svg'],
  ['Python', 'Python.svg'],
  ['JavaScript (ES6+)', 'JavaScript.svg'],
  ['SQL', 'SQL.svg'],
  ['React.js', 'React-Dark.svg'],
  ['Redux Toolkit', 'Redux.svg'],
  ['HTML', 'HTML.svg'],
  ['CSS', 'CSS.svg'],
  ['Tailwind CSS', 'Tailwind CSS.png'],
  ['Node.js', 'NodeJS-Dark.svg'],
  ['Express.js', 'ExpressJS-Dark.svg'],
  ['REST APIs', 'REST-API.svg'],
  ['WebSockets', 'websocket.png'],
  ['PostgreSQL', 'PostgreSQL-Dark.svg'],
  ['MySQL', 'MySQL.svg'],
  ['MongoDB', 'MongoDB.svg'],
  ['Redis', 'Redis-Dark.svg'],
  ['AWS', 'AWS-Dark.svg'],
  ['Docker', 'Docker.svg'],
  ['Git', 'Git.svg'],
  ['GitHub', 'Github-Dark.svg'],
  ['GitHub Actions', 'github action.png'],
  ['CI/CD', 'cicd.png'],
  ['LLMs', 'LLM.png'],
  ['RAG', null],
  ['Embeddings', 'Embeddings.svg'],
  ['Prompt Engineering', 'Prompt Engineering.png'],
  ['LangChain', 'Langchain.png'],
  ['LangGraph', 'LangGraph.png'],
  ['AI Agents', 'Ai Agent.png'],
  ['MCP', 'MCP.png'],
] as const;

export function Skills() {
  return (
    <section id="skills" className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="Skills" />
        <div className={`${styles.row} mt-8 sm:mt-10`} tabIndex={0} role="group" aria-label="Scrolling skills">
          <div className={styles.track} style={{ animationDuration: `${skills.length * 3}s` }}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex">
                {skills.map(([name, icon]) => (
                  <li key={name} className="flex w-28 flex-col items-center gap-2.5 sm:w-32">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-border bg-gradient-to-b from-[var(--bg-elevated)] to-muted shadow-sm sm:h-14 sm:w-14">
                      {icon ? (
                        <Image
                          src={`/icons/${icon}`}
                          alt=""
                          width={32}
                          height={32}
                          loading="eager"
                          className="h-6 w-6 rounded-lg object-contain sm:h-8 sm:w-8"
                        />
                      ) : (
                        <Layers aria-hidden="true" className="h-6 w-6 text-accent sm:h-8 sm:w-8" />
                      )}
                    </span>
                    <span className="text-center text-xs font-medium leading-4 text-foreground sm:text-[13px]">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
