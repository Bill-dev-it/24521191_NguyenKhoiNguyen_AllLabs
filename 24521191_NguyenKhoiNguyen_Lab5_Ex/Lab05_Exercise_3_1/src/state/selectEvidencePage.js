export function selectEvidencePage({
  evidenceList,
  filterTag,
  currentPage,
  pageSize,
}) {
  const filtered =
    filterTag === "all"
      ? evidenceList
      : evidenceList.filter(
          (clip) => clip.tag === filterTag
        );

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / pageSize)
  );

  const page = Math.min(
    Math.max(1, currentPage),
    totalPages
  );

  const start = (page - 1) * pageSize;

  const visibleItems = filtered.slice(
    start,
    start + pageSize
  );

  return {
    filteredCount: filtered.length,
    totalPages,
    page,
    visibleItems,
  };
}
