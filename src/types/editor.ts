export type EditorViewState = 'empty' | 'loading' | 'active';

export type EditorTool =
  | 'select'
  | 'text'
  | 'draw'
  | 'highlight'
  | 'comment'
  | 'zoom';

export type EditorPropertiesTab = 'format' | 'annotate' | 'objects';

export type EditorSelectionType = 'none' | 'text' | 'comment';

export type EditorPageTone = 'blue' | 'violet' | 'slate';

export interface EditorDocumentMeta {
  productName: string;
  fileName: string;
  title: string;
  subtitle: string;
  maxSize: string;
  formats: string;
  security: string;
  totalPages: number;
}

export interface EditorPagePreview {
  id: string;
  label: string;
  title: string;
  tone: EditorPageTone;
  caption: string;
}

export interface EditorProcessingStep {
  id: string;
  label: string;
  status: 'complete' | 'active' | 'pending';
}

export interface EditorSelectionState {
  type: EditorSelectionType;
  title: string;
  description: string;
}

export interface EditorScene {
  view: EditorViewState;
  heading: string;
  subheading: string;
  activeTool: EditorTool;
  activeTab: EditorPropertiesTab;
  activePageId?: string;
  document: EditorDocumentMeta;
  pages: EditorPagePreview[];
  selection: EditorSelectionState;
  healthLabel: string;
  healthProgress: number;
  pageIndicator: string;
  processing?: {
    progress: number;
    label: string;
    steps: EditorProcessingStep[];
  };
}
