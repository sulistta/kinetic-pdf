import EditorShell from '@/components/editor/editor-shell';
import { getEditorScene } from '@/constants/editor';

export const metadata = {
  title: 'Editor Active State'
};

export default function EditorActivePage() {
  return <EditorShell scene={getEditorScene('active')} />;
}
