import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, FolderPlus, Scale, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/marketplace/PropertyCard';
import { EmptyState } from '../components/marketplace/EmptyState';
import { sortProperties } from '../utils/filterProperties';
import { cn } from '../utils/cn';

export function SavedScreen() {
  const navigate = useNavigate();
  const {
    properties,
    savedIds,
    collections,
    createCollection,
    compareIds,
  } = useApp();

  const [sortBy, setSortBy] = useState('newest');
  const [newCollection, setNewCollection] = useState('');
  const [showNewInput, setShowNewInput] = useState(false);
  const [activeCollectionId, setActiveCollectionId] = useState('all');

  const savedProperties = useMemo(() => {
    let list = properties.filter((p) => savedIds.includes(p.id));
    if (activeCollectionId !== 'all') {
      const col = collections.find((c) => c.id === activeCollectionId);
      if (col && col.propertyIds.length > 0) {
        list = list.filter((p) => col.propertyIds.includes(p.id));
      }
    }
    return sortProperties(list, sortBy);
  }, [properties, savedIds, collections, activeCollectionId, sortBy]);

  const handleCreateCollection = (e) => {
    e.preventDefault();
    if (!newCollection.trim()) return;
    createCollection(newCollection);
    setNewCollection('');
    setShowNewInput(false);
  };

  return (
    <div className="px-4 pt-4 pb-24 space-y-3.5">
      {/* Minimal Header */}
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-[26px] font-bold text-[#222222] flex items-center gap-1.5">
          <span>Wishlists</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={savedIds.length}
              initial={{ y: -6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 6, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="text-[15px] font-semibold text-[#222222] inline-block"
            >
              ({savedIds.length})
            </motion.span>
          </AnimatePresence>
        </h1>

        <div className="flex items-center gap-2">
          {compareIds.length >= 2 && (
            <button
              type="button"
              onClick={() => navigate('/compare')}
              className="inline-flex items-center gap-1 rounded-full bg-[#FF385C] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#E31C5F] transition-colors shrink-0"
            >
              <Scale className="h-3 w-3" />
              Compare ({compareIds.length})
            </button>
          )}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort saved properties"
            className="rounded-xl border border-[#EEF2F6] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 focus:outline-none focus:border-[#FF385C] shadow-sm"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low</option>
            <option value="price-desc">Price: High</option>
          </select>
        </div>
      </div>

      {/* Lightweight Horizontal Collections Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 py-0.5">
        <button
          type="button"
          onClick={() => setActiveCollectionId('all')}
          className={cn(
            'shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors',
            activeCollectionId === 'all'
              ? 'bg-[#FF385C] text-white border-[#FF385C]'
              : 'bg-white text-slate-600 border-[#EEF2F6]'
          )}
        >
          All
        </button>

        {collections.map((col) => {
          const isActive = activeCollectionId === col.id;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setActiveCollectionId(isActive ? 'all' : col.id)}
              className={cn(
                'shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors',
                isActive
                  ? 'bg-[#FF385C] text-white border-[#FF385C]'
                  : 'bg-white text-slate-600 border-[#EEF2F6]'
              )}
            >
              {col.name}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setShowNewInput((s) => !s)}
          className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white border border-dashed border-[#FF385C]/40 px-2.5 py-1 text-[11px] font-semibold text-[#FF385C]"
        >
          <FolderPlus className="h-3 w-3" />
          New
        </button>
      </div>

      {showNewInput && (
        <form onSubmit={handleCreateCollection} className="flex items-center gap-2">
          <input
            type="text"
            value={newCollection}
            onChange={(e) => setNewCollection(e.target.value)}
            placeholder="Collection name..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-[#FF385C]"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#FF385C] px-3 py-1.5 text-xs font-semibold text-white shrink-0"
          >
            Add
          </button>
        </form>
      )}

      {/* Compact Saved List or Empty State */}
      {savedProperties.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved properties"
          description="Tap the heart icon on any listing to save it here."
          action={
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF385C] px-4 py-2 text-xs font-semibold text-white"
            >
              <Compass className="h-3.5 w-3.5" />
              Explore Homes
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 pt-1">
          {savedProperties.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              layout="grid"
              compact
              showCompare
            />
          ))}
        </div>
      )}
    </div>
  );
}
