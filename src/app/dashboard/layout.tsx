import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KineticPDF Workspace',
  description: 'Editorial PDF editor workspace built with Next.js and Tauri.'
};

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <div className='min-h-screen bg-editor-bg text-editor-text'>{children}</div>;
}
