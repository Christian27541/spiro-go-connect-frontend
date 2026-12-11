
import api from "./api";

const serviceTypeService = {
    getAll: () => api.get("/service-types/all"),

    getUnused: () => api.get("/service-types/unused"),

    getById: (id) => api.get(`/service-types/${id}`),

    save: (serviceType) =>
        api.post("/service-types/save", serviceType),

    update: (id, serviceType) =>
        api.put(`/service-types/update/${id}`, serviceType),

    delete: (id) =>
        api.delete(`/service-types/delete/${id}`)
};

export default serviceTypeService;
