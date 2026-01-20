import api from "./axios";

export const getFolders = async () => {
  const res = await api.get("/folders");
  return res.data;
};

export const createFolder = async (name, parentId = null) => {
  const res = await api.post("/folders", {
    name,
    parentId,
  });
  return res.data;
};
