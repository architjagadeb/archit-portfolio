import type { IconType } from 'react-icons'
import { RiFileExcel2Fill } from 'react-icons/ri'
import { TbSql } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'
import {
  SiC,
  SiChartdotjs,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiMediapipe,
  SiModelcontextprotocol,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPlotly,
  SiPostman,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSqlalchemy,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'

interface Skill {
  name: string
  Icon?: IconType
  color?: string
}

const BLACK = '#161616'

const TOOLBOX: { title: string; skills: Skill[] }[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#C9A800' },
      { name: 'C', Icon: SiC, color: '#5C6BC0' },
      { name: 'C++', Icon: SiCplusplus, color: '#00599C' },
      { name: 'HTML', Icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', Icon: SiCss, color: '#663399' },
    ],
  },
  {
    title: 'AI/ML',
    skills: [
      { name: 'MCP', Icon: SiModelcontextprotocol, color: BLACK },
      { name: 'FastMCP' },
      { name: 'RAG' },
      { name: 'Groq API' },
      { name: 'scikit-learn', Icon: SiScikitlearn, color: '#F7931E' },
      { name: 'MediaPipe', Icon: SiMediapipe, color: '#0097A7' },
    ],
  },
  {
    title: 'Data & viz',
    skills: [
      { name: 'Pandas', Icon: SiPandas, color: '#150458' },
      { name: 'NumPy', Icon: SiNumpy, color: '#4D77CF' },
      { name: 'Jupyter', Icon: SiJupyter, color: '#F37626' },
      { name: 'Plotly', Icon: SiPlotly, color: '#3F4F75' },
      { name: 'Chart.js', Icon: SiChartdotjs, color: '#FF6384' },
      { name: 'Dash' },
      { name: 'Matplotlib' },
      { name: 'Seaborn' },
      { name: 'Tableau' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'SQL', Icon: TbSql, color: BLACK },
      { name: 'SQLite', Icon: SiSqlite, color: '#0F80CC' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { name: 'Firebase', Icon: SiFirebase, color: '#DD2C00' },
      { name: 'SQLAlchemy', Icon: SiSqlalchemy, color: '#D71F00' },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'React', Icon: SiReact, color: '#149ECA' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
      { name: 'Flask', Icon: SiFlask, color: BLACK },
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express.js', Icon: SiExpress, color: BLACK },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', Icon: SiGit, color: '#F05032' },
      { name: 'GitHub', Icon: SiGithub, color: BLACK },
      { name: 'VS Code', Icon: VscVscode, color: '#007ACC' },
      { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
      { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
      { name: 'Excel', Icon: RiFileExcel2Fill, color: '#217346' },
    ],
  },
]

export default function SkillsSection() {
  return (
    <section id="toolbox" className="relative bg-[var(--band)] border-b-2 border-edge">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-20 sm:pb-[88px]">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
          Toolbox
          <span className="h-0.5 flex-1 max-w-[420px] bg-[var(--rule)]" aria-hidden="true" />
        </p>
        <h2 className="mt-3.5 font-heading font-bold text-3xl sm:text-4xl tracking-tight text-ink">
          What I reach for
        </h2>

        <div className="mt-9">
          {TOOLBOX.map((group) => (
            <div
              key={group.title}
              className="grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] gap-3 md:gap-7 border-t border-[var(--rule)] py-4"
            >
              <h3 className="md:h-[45px] flex items-center text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map(({ name, Icon, color }) => (
                  <li
                    key={name}
                    className={`inline-flex items-center gap-2.5 h-[45px] pr-3.5 rounded-lg border border-[var(--rule)] bg-surface text-[15px] text-ink ${
                      Icon ? 'pl-[7px]' : 'pl-3.5'
                    }`}
                  >
                    {/* The tile stays light in both themes so every logo keeps its own color. */}
                    {Icon && (
                      <span
                        className="w-[30px] h-[30px] rounded-md bg-[#F2F0E9] flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <Icon size={20} color={color} />
                      </span>
                    )}
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
