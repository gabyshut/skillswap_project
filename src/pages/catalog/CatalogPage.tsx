import { defaultFilterValues, useFilters } from '../../shared/hooks/useFilter';
import { FiltersPanel } from '../../features/filters/ui/FiltersPanel/filtersPanel';
import { CategoryList } from '../../widgets/category-list/CategoryList';
import { users } from '../../public/db/users.json';
import { useEffect, useMemo, useRef, useState } from 'react';
import { isEqual } from '../../shared/utils/isEqual';
import styles from './CatalogPage.module.css';
import { TagList } from '../../shared/ui/tagList/tagList';
import { useSearchParams } from 'react-router-dom';

export const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [visibleCount, setVisibleCount] = useState(6);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const { filters, updateFilter, clearFilter } = useFilters(undefined);

  useEffect(() => {
    if (searchParams.has('search')) {
      searchParams.delete('search');
      setSearchParams(searchParams, { replace: true });
    }
  }, []);

  useEffect(() => {
    if (filters.searchQuery !== searchQuery) {
      updateFilter('searchQuery', searchQuery);
    }
  }, [searchQuery, filters.searchQuery, updateFilter]);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      if (filters.gender && user.gender !== filters.gender) return false;

      if (filters.location.length) {
        const isInLocation = filters.location.some(
          loc => user.location === loc
        );

        if (!isInLocation) return false;
      }

      if (filters.role === 'learn' && filters.skills.length > 0) {
        return user.subcategoriesWantToLearn.some(sub =>
          filters.skills.includes(sub.id)
        );
      }

      if (filters.role === 'teach' && filters.skills.length > 0) {
        return user.skillCanTeach.some(s => filters.skills.includes(s.id));
      }

      if (filters.searchQuery.trim()) {
        const searchTerm = filters.searchQuery.toLowerCase().trim();

        const matchesTeachSkills = user.skillCanTeach.some(skill =>
          skill.name.toLowerCase().includes(searchTerm)
        );

        const matchesLearnSkills = user.subcategoriesWantToLearn.some(skill =>
          skill.name.toLowerCase().includes(searchTerm)
        );

        if (!matchesTeachSkills && !matchesLearnSkills) {
          return false;
        }
      }

      return true; // если режим "всё"
    });
  }, [users, filters]);

  const isDefaultFilterState = isEqual(defaultFilterValues, filters);

  // бесконечная прокрутка

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisibleCount(prev => prev + 6);
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.container}>
      <FiltersPanel
        onChange={updateFilter}
        filters={filters}
        onClearClick={clearFilter}
      />

      <div className={styles.list}>
        {isDefaultFilterState ? (
          <>
            <CategoryList
              items={(users as User[]).slice(0, 3)}
              onClick={() => {}}
              name='Популярное'
            />
            <CategoryList
              items={(users as User[]).slice(2, 5)}
              onClick={() => {}}
              name='Новое'
            />
            <CategoryList
              items={(users as User[]).slice(4, visibleCount)}
              // onClick={() => {}}
              name='Рекомендуемое'
            />
            {/* // "триггер" для IntersectionObserver */}
            <div
              ref={loaderRef}
              style={{ height: '50px', backgroundColor: 'red' }}
            />
          </>
        ) : (
          <>
            <TagList filters={filters} onRemove={updateFilter} />
            <CategoryList
              items={filteredUsers as User[]}
              name={`Подходящие предложения: ${filteredUsers.length}`}
              // TODO: add button
            />
          </>
        )}
      </div>
    </div>
  );
};
