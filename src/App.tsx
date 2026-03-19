import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import NoteList from './pages/Home/NoteList';
import NoteEdit from './pages/NoteEdit/NoteEdit';
import Analytics from './pages/Analytics/Analytics';
import Settings from './pages/Settings/Settings';
import ToastContainer from './components/Toast/Toast';
import { useNoteStore } from './stores/noteStore';
import { useCategoryStore } from './stores/categoryStore';
import { useTagStore } from './stores/tagStore';
import { useUIStore } from './stores/uiStore';

export default function App() {
  const loadNotes = useNoteStore((s) => s.loadFromStorage);
  const loadCategories = useCategoryStore((s) => s.loadFromStorage);
  const loadTags = useTagStore((s) => s.loadFromStorage);
  const loadUI = useUIStore((s) => s.loadFromStorage);

  useEffect(() => {
    loadNotes();
    loadCategories();
    loadTags();
    loadUI();
  }, []);

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<NoteList />} />
          <Route path="note/:id" element={<NoteEdit />} />
          <Route path="category/:categoryName" element={<NoteList />} />
          <Route path="tag/:tagName" element={<NoteList />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
