import { ModeToggle } from '@/components/layout/ThemeToggle/theme-toggle';
import { cn } from '@/lib/utils';
import { EditorPagePreview, EditorScene, EditorTool } from '@/types/editor';
import {
  Bookmark,
  Download,
  Highlighter,
  Layers3,
  MessageSquare,
  MessageSquarePlus,
  MousePointer2,
  PenTool,
  Plus,
  Redo2,
  Type,
  Undo2,
  Upload,
  ZoomIn
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';

const editorSections = [
  { label: 'Thumbnails', icon: Layers3, active: true },
  { label: 'Layers', icon: Layers3, active: false },
  { label: 'Comments', icon: MessageSquare, active: false },
  { label: 'Bookmarks', icon: Bookmark, active: false }
] as const;

const editorTools: { id: EditorTool; label: string; icon: LucideIcon }[] = [
  { id: 'select', label: 'Select', icon: MousePointer2 },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'draw', label: 'Draw', icon: PenTool },
  { id: 'highlight', label: 'Highlight', icon: Highlighter },
  { id: 'comment', label: 'Comment', icon: MessageSquarePlus },
  { id: 'zoom', label: 'Zoom', icon: ZoomIn }
];

const sceneLinks = [
  { href: '/dashboard/editor/empty', label: 'Empty' },
  { href: '/dashboard/editor/loading', label: 'Loading' },
  { href: '/dashboard/editor/active', label: 'Active' }
] as const;

type EditorShellProps = {
  scene: EditorScene;
};

export default function EditorShell({ scene }: EditorShellProps) {
  return (
    <div className='editor-shell flex h-[100dvh] flex-col bg-editor-bg text-editor-text'>
      <EditorTopBar scene={scene} />
      <div className='flex min-h-0 flex-1'>
        <EditorSidebar scene={scene} />
        <main className='relative min-h-0 flex-1 overflow-hidden bg-editor-bg'>
          <div className='editor-noise absolute inset-0 opacity-90' />
          <div className='editor-scrollbar relative z-10 h-full overflow-auto'>
            {scene.view === 'empty' && <EmptyWorkspace scene={scene} />}
            {scene.view === 'loading' && <LoadingWorkspace scene={scene} />}
            {scene.view === 'active' && <ActiveWorkspace scene={scene} />}
          </div>
        </main>
        <EditorPropertiesPanel scene={scene} />
      </div>
    </div>
  );
}

function EditorTopBar({ scene }: EditorShellProps) {
  return (
    <header className='border-b border-editor-outline bg-editor-topbar/90 backdrop-blur-xl'>
      <div className='flex h-16 items-center justify-between gap-6 px-6'>
        <div className='flex items-center gap-8'>
          <Link
            href='/dashboard/editor/active'
            className='text-xl font-black tracking-[-0.06em] text-editor-accent'
          >
            {scene.document.productName}
          </Link>
          <nav className='hidden items-center gap-5 text-sm font-medium text-editor-muted md:flex'>
            <span className='text-editor-accent'>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>{scene.view === 'active' ? 'Insert' : 'Help'}</span>
          </nav>
        </div>

        <div className='flex items-center gap-3'>
          <div className='hidden items-center gap-1 rounded-full bg-editor-surface-low px-1 py-1 md:flex'>
            {sceneLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors',
                  link.label.toLowerCase() === scene.view
                    ? 'bg-editor-surface text-editor-text'
                    : 'text-editor-muted hover:text-editor-text'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className='hidden items-center gap-1 border-r border-editor-outline pr-3 md:flex'>
            <IconButton label='Undo' icon={Undo2} />
            <IconButton label='Redo' icon={Redo2} />
          </div>

          <button className='rounded-xl px-4 py-2 text-sm font-semibold text-editor-muted transition-colors hover:bg-editor-surface-low hover:text-editor-text'>
            Save
          </button>
          <button className='editor-gradient rounded-xl px-4 py-2 text-sm font-bold text-editor-accent-contrast shadow-[0_12px_30px_rgba(0,83,219,0.18)] transition-transform hover:scale-[1.01] active:scale-[0.98]'>
            <span className='flex items-center gap-2'>
              <Download className='size-4' />
              Export
            </span>
          </button>
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}

function EditorSidebar({ scene }: EditorShellProps) {
  return (
    <aside className='hidden w-72 shrink-0 border-r border-editor-outline bg-editor-sidebar xl:flex xl:flex-col'>
      <div className='border-b border-editor-outline px-6 py-6'>
        <p className='text-[0.7rem] font-bold uppercase tracking-[0.22em] text-editor-muted'>
          Document Overview
        </p>
        <h2 className='mt-2 text-sm font-semibold text-editor-text'>
          {scene.view === 'active' ? scene.document.fileName : 'Manage Pages'}
        </h2>
      </div>

      <nav className='space-y-1 px-4 py-4'>
        {editorSections.map((section) => {
          const Icon = section.icon;
          const isDisabled = scene.view === 'loading';

          return (
            <button
              key={section.label}
              className={cn(
                'flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] transition-all',
                section.active
                  ? 'bg-editor-accent/10 text-editor-accent'
                  : 'text-editor-muted hover:bg-editor-surface hover:text-editor-text',
                isDisabled && 'pointer-events-none opacity-55'
              )}
            >
              <Icon className='size-4' />
              {section.label}
            </button>
          );
        })}
      </nav>

      <div className='min-h-0 flex-1 px-4 pb-4'>
        {scene.view === 'active' ? (
          <div className='editor-scrollbar flex h-full flex-col gap-4 overflow-auto pr-1'>
            {scene.pages.map((page) => (
              <PageThumbnail
                key={page.id}
                page={page}
                active={page.id === scene.activePageId}
              />
            ))}
          </div>
        ) : (
          <div
            className={cn(
              'flex h-full flex-col items-center justify-center rounded-[1.5rem] bg-editor-surface px-6 text-center',
              scene.view === 'loading' && 'opacity-60'
            )}
          >
            <div className='flex size-16 items-center justify-center rounded-full bg-editor-accent/10 text-editor-accent'>
              {scene.view === 'empty' ? (
                <Upload className='size-7' />
              ) : (
                <Layers3 className='size-7 animate-pulse' />
              )}
            </div>
            <p className='mt-4 text-sm font-semibold text-editor-text'>
              {scene.view === 'empty'
                ? 'No pages yet'
                : 'Generating page previews'}
            </p>
            <p className='mt-2 max-w-[16rem] text-sm leading-6 text-editor-muted'>
              {scene.view === 'empty'
                ? 'Upload a document to populate thumbnails, comments and bookmarks.'
                : 'The preview rail unlocks as soon as the document model is ready.'}
            </p>
          </div>
        )}
      </div>

      <div className='border-t border-editor-outline p-4'>
        <button
          className={cn(
            'flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors',
            scene.view === 'empty'
              ? 'bg-editor-surface-high text-editor-muted'
              : 'bg-editor-accent/10 text-editor-accent hover:bg-editor-accent/15',
            scene.view !== 'active' && 'opacity-70'
          )}
        >
          <Plus className='size-4' />
          Add Page
        </button>
      </div>
    </aside>
  );
}

function PageThumbnail({
  page,
  active
}: {
  page: EditorPagePreview;
  active: boolean;
}) {
  return (
    <div className='space-y-2'>
      <div
        className={cn(
          'rounded-[1.4rem] border border-editor-outline bg-editor-surface p-3 transition-colors',
          active &&
            'border-editor-accent bg-editor-accent/8 shadow-[0_18px_40px_rgba(0,83,219,0.10)] dark:shadow-[0_20px_45px_rgba(0,0,0,0.3)]'
        )}
      >
        <div className='aspect-[3/4] rounded-[1rem] bg-white p-4 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.05)]'>
          <div className={cn('h-full rounded-[0.8rem] p-4', thumbnailTone(page.tone))}>
            <div className='flex h-full flex-col justify-between'>
              <div className='space-y-2'>
                <div className='h-2.5 w-16 rounded-full bg-white/80' />
                <div className='h-2.5 w-24 rounded-full bg-white/55' />
              </div>
              <div className='space-y-2'>
                <div className='h-14 rounded-[0.8rem] bg-white/65' />
                <div className='grid grid-cols-3 gap-2'>
                  <div className='h-7 rounded-full bg-white/80' />
                  <div className='h-10 rounded-full bg-white/35' />
                  <div className='h-12 rounded-full bg-white/55' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='px-1'>
        <p
          className={cn(
            'text-[0.7rem] font-bold uppercase tracking-[0.18em]',
            active ? 'text-editor-accent' : 'text-editor-muted'
          )}
        >
          {page.label}
        </p>
        <p className='mt-1 text-sm font-semibold text-editor-text'>{page.title}</p>
        <p className='mt-1 text-sm leading-5 text-editor-muted'>{page.caption}</p>
      </div>
    </div>
  );
}

function EmptyWorkspace({ scene }: EditorShellProps) {
  return (
    <section className='relative flex min-h-full items-center justify-center px-6 py-10 lg:px-10'>
      <FloatingToolbar scene={scene} disabled className='top-8' />

      <div className='relative w-full max-w-3xl'>
        <div className='absolute inset-x-16 top-12 h-64 rounded-full bg-editor-accent/10 blur-[120px]' />
        <div className='editor-canvas-shadow relative overflow-hidden rounded-[2rem] border border-dashed border-editor-outline-strong bg-editor-canvas px-8 py-12 text-center sm:px-14 sm:py-16'>
          <div className='mx-auto flex size-20 items-center justify-center rounded-full bg-editor-accent/10 text-editor-accent shadow-[inset_0_0_0_1px_var(--editor-outline)] transition-transform duration-300 hover:scale-105'>
            <Upload className='size-10' />
          </div>
          <h1 className='mt-8 text-4xl font-black tracking-[-0.05em] text-editor-text'>
            {scene.heading}
          </h1>
          <p className='mx-auto mt-4 max-w-xl text-base leading-7 text-editor-muted'>
            {scene.subheading}
          </p>

          <div className='mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row'>
            <button className='editor-gradient inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-sm font-bold text-editor-accent-contrast shadow-[0_18px_48px_rgba(0,83,219,0.22)] transition-transform hover:scale-[1.01] active:scale-[0.98]'>
              <Plus className='size-4' />
              Upload File
            </button>
            <span className='text-[0.7rem] font-bold uppercase tracking-[0.24em] text-editor-muted'>
              or
            </span>
            <button className='rounded-2xl bg-editor-surface-high px-8 py-4 text-sm font-bold text-editor-text transition-colors hover:bg-editor-surface-low'>
              Browse Files
            </button>
          </div>

          <div className='mt-14 grid gap-4 border-t border-editor-outline px-2 pt-10 sm:grid-cols-3'>
            <StatBlock label='Max Size' value={scene.document.maxSize} />
            <StatBlock label='Formats' value={scene.document.formats} />
            <StatBlock label='Security' value={scene.document.security} />
          </div>
        </div>
      </div>

      <div className='pointer-events-none absolute bottom-8 right-10 hidden items-center gap-4 lg:flex'>
        <span className='text-[3.3rem] font-black tracking-[-0.08em] text-editor-surface-high'>
          {scene.pageIndicator}
        </span>
        <div className='h-px w-14 bg-editor-outline' />
      </div>
    </section>
  );
}

function LoadingWorkspace({ scene }: EditorShellProps) {
  return (
    <section className='relative flex min-h-full items-center justify-center overflow-hidden px-6 py-10'>
      <div className='absolute inset-0 flex items-center justify-center blur-sm opacity-20'>
        <div className='editor-canvas-shadow flex aspect-[1/1.414] w-full max-w-3xl flex-col rounded-[0.35rem] bg-editor-canvas p-12'>
          <div className='space-y-3'>
            <div className='h-5 w-48 rounded-full bg-editor-surface-high' />
            <div className='h-3 w-32 rounded-full bg-editor-surface-high' />
          </div>
          <div className='mt-10 flex-1 rounded-[1.5rem] bg-editor-surface-low' />
        </div>
      </div>

      <div className='relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center'>
        <div className='relative'>
          <div className='flex size-20 items-center justify-center rounded-full bg-editor-accent/12 text-editor-accent'>
            <Layers3 className='size-10 animate-pulse' />
          </div>
          <div className='absolute inset-[-18px] rounded-full border-4 border-editor-accent/10' />
        </div>

        <h1 className='mt-8 text-4xl font-black tracking-[-0.05em] text-editor-text'>
          {scene.heading}
        </h1>
        <p className='mt-4 text-base leading-7 text-editor-muted'>
          {scene.subheading}
        </p>

        <div className='mt-10 w-full rounded-full bg-editor-surface-high p-1'>
          <div
            className='editor-gradient h-3 rounded-full transition-all'
            style={{ width: `${scene.processing?.progress ?? 0}%` }}
          />
        </div>
        <div className='mt-3 flex w-full items-center justify-between text-[0.7rem] font-bold uppercase tracking-[0.2em]'>
          <span className='text-editor-muted'>{scene.processing?.label}</span>
          <span className='text-editor-accent'>{scene.processing?.progress}%</span>
        </div>

        <div className='mt-12 flex flex-wrap justify-center gap-3'>
          {scene.processing?.steps.map((step) => (
            <div
              key={step.id}
              className={cn(
                'rounded-full border px-4 py-2 text-[0.7rem] font-semibold tracking-[0.08em]',
                step.status === 'complete' &&
                  'border-editor-outline bg-editor-surface text-editor-muted',
                step.status === 'active' &&
                  'border-editor-accent/20 bg-editor-accent/10 text-editor-accent',
                step.status === 'pending' &&
                  'border-editor-outline bg-editor-surface text-editor-muted opacity-60'
              )}
            >
              {step.label}
            </div>
          ))}
        </div>
      </div>

      <FloatingToolbar scene={scene} disabled className='top-auto bottom-10' />
    </section>
  );
}

function ActiveWorkspace({ scene }: EditorShellProps) {
  return (
    <section className='relative flex min-h-full justify-center px-6 py-10 lg:px-10'>
      <FloatingToolbar scene={scene} className='top-6' />

      <div className='w-full max-w-5xl pt-20'>
        <div className='editor-canvas-shadow relative aspect-[1/1.414] overflow-hidden rounded-[0.35rem] bg-editor-canvas p-10 text-slate-800 sm:p-16'>
          <div className='max-w-3xl'>
            <div className='mb-12'>
              <p className='text-xs font-bold uppercase tracking-[0.22em] text-slate-400'>
                {scene.document.fileName}
              </p>
              <h1 className='mt-3 text-4xl font-black tracking-[-0.05em] text-slate-900'>
                {scene.document.title}
              </h1>
              <p className='mt-2 text-sm text-slate-500'>{scene.document.subtitle}</p>
            </div>

            <div className='space-y-6 text-lg leading-relaxed text-slate-700'>
              <p>
                Based on our preliminary analysis, the growth trajectory for Q4 has
                exceeded previous expectations by 14%. This shift is largely attributed
                to the successful integration of our new cloud-based ecosystem.
              </p>
              <p>
                <span className='rounded bg-yellow-200/70 px-1.5'>
                  Our core infrastructure projects reached completion three weeks ahead
                  of schedule.
                </span>{' '}
                This acceleration allowed the engineering team to pivot toward long-term
                optimization strategies earlier than anticipated.
              </p>
            </div>

            <div className='mt-10 rounded-[1.5rem] bg-slate-50 p-8 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.05)]'>
              <div className='flex items-end gap-3'>
                <div className='h-28 flex-1 rounded-t-xl bg-slate-200' />
                <div className='h-40 flex-1 rounded-t-xl bg-slate-200' />
                <div className='relative h-52 flex-1 rounded-t-xl bg-blue-600'>
                  <div className='absolute -top-12 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white shadow-lg'>
                    Peak performance: 94%
                  </div>
                </div>
                <div className='h-32 flex-1 rounded-t-xl bg-slate-200' />
                <div className='h-44 flex-1 rounded-t-xl bg-slate-200' />
              </div>
              <div className='mt-4 flex justify-between text-[0.7rem] font-bold uppercase tracking-[0.2em] text-slate-400'>
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
              </div>
            </div>

            <div className='mt-10 space-y-3'>
              <div className='h-4 w-3/4 rounded-full bg-slate-100' />
              <div className='h-4 rounded-full bg-slate-100' />
              <div className='h-4 w-5/6 rounded-full bg-slate-100' />
            </div>
          </div>

          <div className='absolute left-[22%] top-[54%] h-10 w-[33%] border-2 border-editor-accent shadow-[0_0_0_10px_rgba(0,83,219,0.10)] dark:shadow-[0_0_0_10px_rgba(133,173,255,0.12)]'>
            <SelectionHandle className='-left-1 -top-1' />
            <SelectionHandle className='-right-1 -top-1' />
            <SelectionHandle className='-bottom-1 -left-1' />
            <SelectionHandle className='-bottom-1 -right-1' />
          </div>

          <div className='absolute right-[9%] top-[42%] w-72 rounded-[1.4rem] border-2 border-editor-accent bg-white p-4 shadow-[0_28px_60px_rgba(15,23,42,0.18)]'>
            <div className='flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-editor-accent'>
              <span className='size-2 rounded-full bg-editor-accent' />
              Editing Text
            </div>
            <p className='mt-3 text-sm leading-6 text-slate-700'>
              Drafting the 2025 forecast based on these results. Initial data suggests
              a 12% rise in retained revenue.
            </p>
            <div className='absolute -left-1 top-1/2 h-10 w-1 -translate-y-1/2 rounded-full bg-editor-accent' />
          </div>

          <div className='group absolute right-6 top-[34%]'>
            <div className='flex size-12 items-center justify-center rounded-full bg-violet-500 text-white shadow-[0_16px_40px_rgba(109,40,217,0.25)] transition-transform group-hover:scale-105'>
              <MessageSquare className='size-5' />
            </div>
            <div className='absolute left-14 top-0 w-56 rounded-[1.2rem] border border-slate-100 bg-white p-4 opacity-0 shadow-[0_20px_40px_rgba(15,23,42,0.14)] transition-opacity group-hover:opacity-100'>
              <p className='text-[0.7rem] font-bold uppercase tracking-[0.18em] text-violet-600'>
                Sarah Jenkins
              </p>
              <p className='mt-2 text-sm leading-6 text-slate-600'>
                Should we verify these Q4 numbers with the audit team?
              </p>
            </div>
          </div>

          <div className='absolute bottom-8 left-1/2 -translate-x-1/2 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-slate-300'>
            {scene.pageIndicator} • Confidential
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingToolbar({
  scene,
  disabled,
  className
}: EditorShellProps & { disabled?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        'editor-floating-toolbar absolute left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-[1.4rem] border border-editor-outline px-3 py-2 editor-soft-shadow',
        disabled && 'opacity-45',
        className
      )}
    >
      {editorTools.map((tool, index) => {
        const Icon = tool.icon;
        const active = !disabled && tool.id === scene.activeTool;

        return (
          <div key={tool.id} className='flex items-center gap-1'>
            {(index === 1 || index === 4) && (
              <div className='mx-1 h-6 w-px bg-editor-outline' />
            )}
            <button
              className={cn(
                'flex size-10 items-center justify-center rounded-full text-editor-muted transition-all',
                active && 'bg-editor-accent text-editor-accent-contrast shadow-lg',
                !active && !disabled && 'hover:bg-editor-surface hover:text-editor-text'
              )}
              aria-label={tool.label}
            >
              <Icon className='size-[18px]' />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function EditorPropertiesPanel({ scene }: EditorShellProps) {
  const tabs = ['format', 'annotate', 'objects'] as const;

  return (
    <aside className='hidden w-80 shrink-0 border-l border-editor-outline bg-editor-sidebar 2xl:flex 2xl:flex-col'>
      <div className='border-b border-editor-outline px-6 py-6'>
        <p className='text-[0.7rem] font-bold uppercase tracking-[0.22em] text-editor-muted'>
          Properties
        </p>
        <p className='mt-2 text-sm font-semibold text-editor-text'>
          {scene.view === 'active' ? scene.selection.title : 'Contextual Tools'}
        </p>
      </div>

      <div className='flex border-b border-editor-outline px-3'>
        {tabs.map((tab) => (
          <button
            key={tab}
            className={cn(
              'flex-1 border-b-2 px-3 py-3 text-sm font-semibold capitalize transition-colors',
              scene.activeTab === tab
                ? 'border-editor-accent text-editor-accent'
                : 'border-transparent text-editor-muted hover:text-editor-text',
              scene.view === 'loading' && 'pointer-events-none opacity-60'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className='editor-scrollbar min-h-0 flex-1 overflow-auto px-6 py-6'>
        {scene.view === 'empty' && <EmptyProperties scene={scene} />}
        {scene.view === 'loading' && <LoadingProperties />}
        {scene.view === 'active' && <ActiveProperties scene={scene} />}
      </div>
    </aside>
  );
}

function EmptyProperties({ scene }: EditorShellProps) {
  return (
    <div className='flex h-full flex-col justify-between gap-8'>
      <div className='flex flex-1 flex-col items-center justify-center rounded-[1.8rem] bg-editor-surface px-8 text-center'>
        <Type className='size-12 text-editor-muted' />
        <p className='mt-4 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-editor-muted'>
          {scene.selection.title}
        </p>
        <p className='mt-3 text-sm leading-6 text-editor-muted'>
          {scene.selection.description}
        </p>
      </div>
      <HealthCard scene={scene} />
    </div>
  );
}

function LoadingProperties() {
  return (
    <div className='space-y-6 opacity-70'>
      <div className='space-y-3'>
        <div className='h-3 w-28 rounded-full bg-editor-surface-high' />
        <div className='h-12 rounded-[1rem] bg-editor-surface' />
      </div>
      <div className='space-y-3'>
        <div className='h-3 w-24 rounded-full bg-editor-surface-high' />
        <div className='grid grid-cols-2 gap-3'>
          <div className='h-12 rounded-[1rem] bg-editor-surface' />
          <div className='h-12 rounded-[1rem] bg-editor-surface' />
        </div>
      </div>
      <div className='space-y-3'>
        <div className='h-3 w-20 rounded-full bg-editor-surface-high' />
        <div className='grid grid-cols-4 gap-3'>
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className='aspect-square rounded-[1rem] bg-editor-surface'
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ActiveProperties({ scene }: EditorShellProps) {
  return (
    <div className='space-y-8'>
      <section>
        <div className='mb-4 flex items-center gap-2'>
          <Type className='size-4 text-editor-accent' />
          <h3 className='text-sm font-semibold text-editor-text'>Typography</h3>
        </div>
        <div className='space-y-3'>
          <PropertyField label='Typeface' value='Inter' />
          <div className='grid grid-cols-2 gap-3'>
            <PropertyField label='Weight' value='Regular' />
            <PropertyField label='Size' value='14 pt' />
          </div>
        </div>
      </section>

      <section>
        <div className='mb-4 flex items-center gap-2'>
          <PenTool className='size-4 text-editor-accent' />
          <h3 className='text-sm font-semibold text-editor-text'>Styling</h3>
        </div>
        <div className='grid grid-cols-4 gap-3'>
          {['Bold', 'Italic', 'Align', 'Color'].map((item) => (
            <button
              key={item}
              className='rounded-[1rem] bg-editor-surface p-4 text-center text-xs font-semibold text-editor-text transition-colors hover:bg-editor-surface-high'
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className='mb-4 flex items-center gap-2'>
          <Layers3 className='size-4 text-editor-accent' />
          <h3 className='text-sm font-semibold text-editor-text'>Position</h3>
        </div>
        <div className='grid grid-cols-2 gap-3'>
          <PropertyField label='X Position' value='22%' />
          <PropertyField label='Y Position' value='54%' />
        </div>
      </section>

      <HealthCard scene={scene} />
    </div>
  );
}

function PropertyField({ label, value }: { label: string; value: string }) {
  return (
    <div className='rounded-[1.2rem] bg-editor-surface p-4'>
      <p className='text-[0.68rem] font-bold uppercase tracking-[0.18em] text-editor-muted'>
        {label}
      </p>
      <p className='mt-2 text-sm font-semibold text-editor-text'>{value}</p>
    </div>
  );
}

function HealthCard({ scene }: EditorShellProps) {
  return (
    <div className='rounded-[1.6rem] bg-editor-surface p-5'>
      <div className='flex items-center justify-between gap-3'>
        <span className='text-[0.7rem] font-bold uppercase tracking-[0.22em] text-editor-muted'>
          Document Health
        </span>
        <span className='text-[0.7rem] font-bold uppercase tracking-[0.18em] text-editor-accent'>
          {scene.healthLabel}
        </span>
      </div>
      <div className='mt-4 h-2 rounded-full bg-editor-surface-high'>
        <div
          className='editor-gradient h-full rounded-full'
          style={{ width: `${scene.healthProgress}%` }}
        />
      </div>
    </div>
  );
}

function IconButton({
  icon: Icon,
  label
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <button
      aria-label={label}
      className='flex size-9 items-center justify-center rounded-xl text-editor-muted transition-colors hover:bg-editor-surface-low hover:text-editor-text'
    >
      <Icon className='size-4' />
    </button>
  );
}

function StatBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className='space-y-2'>
      <p className='text-[0.68rem] font-bold uppercase tracking-[0.22em] text-editor-muted'>
        {label}
      </p>
      <p className='text-base font-semibold text-editor-text'>{value}</p>
    </div>
  );
}

function SelectionHandle({ className }: { className: string }) {
  return (
    <div
      className={cn(
        'absolute size-2 rounded-[2px] border border-editor-accent bg-white',
        className
      )}
    />
  );
}

function thumbnailTone(tone: EditorPagePreview['tone']) {
  if (tone === 'blue') {
    return 'bg-[linear-gradient(180deg,#eff6ff_0%,#dbeafe_100%)]';
  }

  if (tone === 'violet') {
    return 'bg-[linear-gradient(180deg,#f5f3ff_0%,#ede9fe_100%)]';
  }

  return 'bg-[linear-gradient(180deg,#f8fafc_0%,#e2e8f0_100%)]';
}
