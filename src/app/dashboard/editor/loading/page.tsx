import EditorShell from '@/components/editor/editor-shell';
import { getEditorScene } from '@/constants/editor';

export const metadata = {
  title: 'Editor Loading State'
};

export default function EditorLoadingPage() {
  return <EditorShell scene={getEditorScene('loading')} />;
}
