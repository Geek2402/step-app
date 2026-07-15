'use client'

import { useState } from 'react'
import CodeBlock from '@/components/ui/code-block'
import { SegmentedTabs } from '@/components/ui/segmented-tabs'
import type { Accent } from '@/lib/ui/accent'
import { ENDPOINTS } from './endpoints-data'
import { buildNodeSample, buildPythonSample, CodeSample } from './endpoint-code-samples'

type InstallTab = 'node' | 'python'

const registerEndpoint = ENDPOINTS.find((ep) => ep.id === 'register')!

export interface DocsInstallationProps {
  tabNodeLabel: string
  tabPythonLabel: string
  stepInstallLabel: string
  stepInitLabel: string
  stepCreateLabel: string
  /** Accent des onglets Node/Python — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: Accent
}

/** Contenu de la section "Installation" : node/python — package, init du client, premier appel. */
export function DocsInstallation({
  tabNodeLabel,
  tabPythonLabel,
  stepInstallLabel,
  stepInitLabel,
  stepCreateLabel,
  accent = 'dev',
}: DocsInstallationProps) {
  const [tab, setTab] = useState<InstallTab>('node')

  return (
    <div>
      <SegmentedTabs
        value={tab}
        onChange={setTab}
        options={[
          { value: 'node', label: tabNodeLabel },
          { value: 'python', label: tabPythonLabel },
        ]}
        accent={accent}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="step-card">
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '12px' }}>
            {stepInstallLabel}
          </div>
          <CodeBlock>{tab === 'node' ? 'npm install @step/auth' : 'pip install step-auth'}</CodeBlock>
        </div>

        <div className="step-card">
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '12px' }}>
            {stepInitLabel}
          </div>
          <CodeSample
            code={
              tab === 'node'
                ? "import { StepClient } from '@step/auth'\n\nconst step = new StepClient({ appToken: 'sk_live_...' })"
                : "from step_auth import StepClient\n\nstep_client = StepClient(app_token='sk_live_...')"
            }
          />
        </div>

        <div className="step-card">
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)', marginBottom: '12px' }}>
            {stepCreateLabel}
          </div>
          <CodeSample code={tab === 'node' ? buildNodeSample(registerEndpoint) : buildPythonSample(registerEndpoint)} />
        </div>
      </div>
    </div>
  )
}
