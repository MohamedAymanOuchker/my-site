import { useCallback, useState } from 'react';
import { ProjectCard, type Project } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './Reveal';
import { educationalRobotPath } from '../content/identity';
import { ShowMoreButton } from './ShowMoreButton';

const INITIAL_VISIBLE = 5;

export function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [expanded, setExpanded] = useState(false);

  const closeProject = useCallback(() => setSelected(null), []);
  const visible = expanded ? projects : projects.slice(0, INITIAL_VISIBLE);

  return (
    <section id="work" tabIndex={-1} className="relative border-b border-line bg-void py-28 md:py-36">
      <div className="mx-auto max-w-wide px-5 md:px-10">
        <SectionHeading
          index="03"
          kicker="Selected Work"
          title="Selected engineering projects"
          description="A cross-section of robotics, computer-vision and embedded projects — from autonomous field robots to aerospace fuel systems."
        />

        <p className="mb-6"><a className="text-lime underline underline-offset-4" href={`${import.meta.env.BASE_URL}${educationalRobotPath}`}>Read the Educational Robot case study</a></p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visible.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              index={index}
              featured={index === 0}
              onSelect={() => setSelected(project)}
            />
          ))}
        </div>

        {projects.length > INITIAL_VISIBLE && (
          <ShowMoreButton
            expanded={expanded}
            onToggle={() => setExpanded((v) => !v)}
            collapsedLabel={`Show all ${projects.length} projects`}
            expandedLabel="Show fewer projects"
          />
        )}
      </div>

      <ProjectModal project={selected} onClose={closeProject} />
    </section>
  );
}
