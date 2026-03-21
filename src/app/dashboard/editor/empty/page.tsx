import EditorShell from '@/components/editor/editor-shell';
import { getEditorScene } from '@/constants/editor';

export const metadata = {
  title: 'Editor Empty State'
};

export default function EditorEmptyPage() {
  return <EditorShell scene={getEditorScene('empty')} />;
}
