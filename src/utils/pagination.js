export const getPaginationParams = ({ page, perPage }) => ({
  skip: (page - 1) * perPage,
  limit: perPage,
});

export const buildPaginationData = ({ page, perPage, totalItems }) => {
  const totalPages = Math.ceil(totalItems / perPage);

  return {
    page,
    perPage,
    totalItems,
    totalPages,
    hasPreviousPage: page > 1,
    hasNextPage: page < totalPages,
  };
};
