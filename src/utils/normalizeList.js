const normalizeList = (response) => {
  if (!response) return [];

  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response.data)) {
    return response.data;
  }

  if (Array.isArray(response.data?.content)) {
    return response.data.content;
  }

  if (Array.isArray(response.content)) {
    return response.content;
  }

  return [];
};

export default normalizeList;