import type { Metadata } from 'next'
import { PageHeader } from '@/components/structures/page/header/PageHeader'
import { ProjectsBoard } from '@/composites/work/projects/ProjectsBoard'
import { listProjects, projectFields } from '@/core/services/work/ProjectService'
import {
  boardColumns,
  platformOptions,
  priorityOptions,
  youtuberOptions,
} from '@/core/services/work/shared'
import { workViewer } from '@/core/services/work/visibility'
import { requirePermission } from '@/core/wrappers/requireUser'
import { PAGE_STYLES } from '@/declarations/ui/variants'
import { PROJECT_COPY } from '@/declarations/work/copy'
import { Permissions } from '@/utils/constants/access/permissions'
import { WorkflowScopes } from '@/utils/constants/organisation/workflow'

export const metadata: Metadata = { title: PROJECT_COPY.title }

/**
 * Project board
 * @return {Promise<JSX.Element>} - Board page
 */

export default async function ProjectsPage() {
  const { session, access, scope } = await requirePermission(Permissions.ProjectRead)
  const perimeter = await scope()

  const [projects, columns, fields, youtubers, priorities, platforms] = await Promise.all([
    listProjects(perimeter, workViewer(session, access)),
    boardColumns(WorkflowScopes.Project),
    projectFields(perimeter),
    youtuberOptions(),
    priorityOptions(),
    platformOptions(),
  ])

  return (
    <div className={PAGE_STYLES.wrapper}>
      <PageHeader title={PROJECT_COPY.title} heroDescription={PROJECT_COPY.heroDescription} />
      <ProjectsBoard
        initialProjects={projects}
        columns={columns}
        fields={fields}
        youtubers={youtubers}
        priorities={priorities}
        platforms={platforms}
        canCreate={access.can(Permissions.ProjectCreate)}
        canUpdate={access.can(Permissions.ProjectUpdate)}
        canDelete={access.can(Permissions.ProjectDelete)}
      />
    </div>
  )
}
