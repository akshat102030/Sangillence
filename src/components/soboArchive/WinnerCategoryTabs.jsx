import { WINNER_TOP_TABS, skillAwardCategories } from '../../data/sobo/resultPresentation';

/**
 * Accessible category tabs and skill sub-filter controls for exploring
 * published SOBO'25 winner groups.
 */
function WinnerCategoryTabs({
  activeTab,
  onTabChange,
  activeSkillId,
  onSkillChange,
}) {
  return (
    <div className="space-y-4">
      {/* Primary Award Group Tabs */}
      <div
        role="tablist"
        aria-label="SOBO award categories"
        className="flex flex-wrap gap-2"
      >
        {WINNER_TOP_TABS.map((tab) => {
          const isSelected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onTabChange(tab.id)}
              className={`sg-btn sg-btn--medium ${
                isSelected ? 'sg-btn--primary' : 'sg-btn--outline'
              }`.trim()}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Sub-category filter when viewing Skill Awards */}
      {activeTab === 'skills' && (
        <div
          aria-label="Skill award filters"
          className="flex flex-wrap gap-2 pt-1"
        >
          <button
            type="button"
            aria-pressed={activeSkillId === 'all'}
            onClick={() => onSkillChange('all')}
            className={`sg-tour-step-pill !w-auto !px-3 ${
              activeSkillId === 'all' ? 'sg-tour-step-pill--active' : ''
            }`.trim()}
          >
            All Skill Awards
          </button>

          {skillAwardCategories.map((cat) => {
            const isActive = cat.id === activeSkillId;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSkillChange(cat.id)}
                className={`sg-tour-step-pill !w-auto !px-3 ${
                  isActive ? 'sg-tour-step-pill--active' : ''
                }`.trim()}
              >
                {cat.label} ({cat.entries.length})
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default WinnerCategoryTabs;
