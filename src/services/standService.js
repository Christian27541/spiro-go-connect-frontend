
import api from "./api";

const standService = {
    getAll: () => api.get("/stands/all"),

    getFreeStands: () => api.get("/stands/free"),

    getById: (id) => api.get(`/stands/${id}`),

    save: (stand) => api.post("/stands/save", stand),

    update: (id, stand) =>
        api.put(`/stands/update/${id}`, stand),

    delete: (id) =>
        api.delete(`/stands/delete/${id}`)
};

export default standService;
