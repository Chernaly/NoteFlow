import MDEditor from '@uiw/react-md-editor';
import { useEffect, useState } from 'react';
import { useUIStore } from '../../stores/uiStore';

interface Props {
  value: string;
  onChange: (val: string) => void;
}

export default function NoteEditor({ value, onChange }: Props) {
  const theme = useUIStore((s) => s.theme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-96 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />;

  return (
    <div data-color-mode={theme} className="w-full">
      <MDEditor
        value={value}
        onChange={(val) => onChange(val || '')}
        height={450}
        preview="live"
        className="!border-gray-200 dark:!border-gray-700"
      />
    </div>
  );
}
