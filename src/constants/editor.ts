import {
  EditorDocumentMeta,
  EditorPagePreview,
  EditorScene,
  EditorViewState
} from '@/types/editor';

const documentMeta: EditorDocumentMeta = {
  productName: 'KineticPDF',
  fileName: 'Q4_Report_2024.pdf',
  title: 'Quarterly Financial Performance',
  subtitle: 'Fiscal Year 2024 • Prepared by Strategic Ops',
  maxSize: '500 MB',
  formats: 'PDF, DOCX',
  security: 'AES-256',
  totalPages: 20
};

const pages: EditorPagePreview[] = [
  {
    id: 'page-1',
    label: 'Page 1',
    title: 'Executive Summary',
    tone: 'blue',
    caption: 'Highlights, revenue growth and annotations'
  },
  {
    id: 'page-2',
    label: 'Page 2',
    title: 'Operations Review',
    tone: 'violet',
    caption: 'Tables, benchmarks and regional rollout notes'
  },
  {
    id: 'page-3',
    label: 'Page 3',
    title: 'Forecast Notes',
    tone: 'slate',
    caption: 'Conclusion, risks and 2025 planning'
  }
];

const scenes: Record<EditorViewState, EditorScene> = {
  empty: {
    view: 'empty',
    heading: 'Ready to edit?',
    subheading: 'Drag and drop your PDF here or click to upload.',
    activeTool: 'text',
    activeTab: 'format',
    document: documentMeta,
    pages,
    selection: {
      type: 'none',
      title: 'No selection',
      description: 'Select an element on the canvas to edit its properties.'
    },
    healthLabel: 'Scanning',
    healthProgress: 32,
    pageIndicator: 'PAGE 00'
  },
  loading: {
    view: 'loading',
    heading: 'Processing your document...',
    subheading:
      'Optimizing layers and rendering high-fidelity previews for your Kinetic Canvas.',
    activeTool: 'select',
    activeTab: 'format',
    document: documentMeta,
    pages,
    selection: {
      type: 'none',
      title: 'Contextual tools',
      description: 'The properties panel will unlock as soon as the document is ready.'
    },
    healthLabel: 'Processing fonts',
    healthProgress: 65,
    pageIndicator: 'PAGE 01',
    processing: {
      progress: 65,
      label: 'Analyzing structure',
      steps: [
        { id: 'upload', label: 'File uploaded', status: 'complete' },
        { id: 'fonts', label: 'Processing fonts', status: 'active' },
        { id: 'ready', label: 'Ready to edit', status: 'pending' }
      ]
    }
  },
  active: {
    view: 'active',
    heading: documentMeta.title,
    subheading: documentMeta.subtitle,
    activeTool: 'text',
    activeTab: 'format',
    activePageId: 'page-1',
    document: documentMeta,
    pages,
    selection: {
      type: 'text',
      title: 'Selection: Text Block',
      description: 'Drafting the 2025 forecast based on the selected annotation.'
    },
    healthLabel: 'Synced',
    healthProgress: 100,
    pageIndicator: 'Page 1 of 20'
  }
};

export function getEditorScene(view: EditorViewState) {
  return scenes[view];
}
