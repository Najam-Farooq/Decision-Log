import { useState, useMemo } from 'react';
import type { Decision, DecisionStatus } from '../types';
import { SEED_DECISIONS } from '../data/seed';
import Header       from './Header';
import Toolbar      from './Toolbar';
import DecisionList from './DecisionList';
import DecisionModal from './DecisionModal';
import DetailDrawer  from './DetailDrawer';
import { v4 as uuidv4 } from 'uuid';

type FilterValue = 'all' | DecisionStatus;
type ModalMode   = { mode: 'add' } | { mode: 'edit'; decision: Decision } | null;

interface DemoAppProps {
  onBack: () => void;
}

export default function DemoApp({ onBack }: DemoAppProps) {
  const [decisions, setDecisions] = useState<Decision[]>(SEED_DECISIONS);
  const [search,    setSearch]    = useState('');
  const [filter,    setFilter]    = useState<FilterValue>('all');
  const [modal,     setModal]     = useState<ModalMode>(null);
  const [detail,    setDetail]    = useState<Decision | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return decisions.filter(d => {
      const matchStatus = filter === 'all' || d.status === filter;
      const matchSearch = !q
        || d.title.toLowerCase().includes(q)
        || d.context.toLowerCase().includes(q)
        || d.decision.toLowerCase().includes(q)
        || d.rationale.toLowerCase().includes(q)
        || d.author.toLowerCase().includes(q)
        || d.tags.some(t => t.toLowerCase().includes(q));
      return matchStatus && matchSearch;
    });
  }, [decisions, search, filter]);

  function handleSave(data: Omit<Decision, 'id'>) {
    if (modal?.mode === 'edit') {
      const updated: Decision = { id: modal.decision.id, ...data };
      setDecisions(prev => prev.map(d => d.id === updated.id ? updated : d));
      if (detail?.id === updated.id) setDetail(updated);
    } else {
      setDecisions(prev => [{ id: uuidv4(), ...data }, ...prev]);
    }
    setModal(null);
  }

  function handleDelete(id: string) {
    setDecisions(prev => prev.filter(d => d.id !== id));
    if (detail?.id === id) setDetail(null);
  }

  function handleEdit(d: Decision) {
    setDetail(null);
    setModal({ mode: 'edit', decision: d });
  }

  return (
    <>
      <Header
        decisions={decisions}
        onAdd={() => setModal({ mode: 'add' })}
        onBack={onBack}
      />
      <Toolbar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
        resultCount={filtered.length}
        totalCount={decisions.length}
      />
      <DecisionList
        decisions={filtered}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onClick={setDetail}
      />
      {modal && (
        <DecisionModal
          initial={modal.mode === 'edit' ? modal.decision : null}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
      {detail && (
        <DetailDrawer
          decision={detail}
          onClose={() => setDetail(null)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}
