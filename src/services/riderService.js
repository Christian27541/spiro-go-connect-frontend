
import api from "./api";

const riderService = {
    getAll: () => api.get("/riders/all"),

    getById: (id) => api.get(`/riders/${id}`),

    getByServiceType: (name) =>
        api.get("/riders/by-service-type", {
            params: { name }
        }),

    save: (rider) =>
        api.post("/riders/save", rider),

    update: (id, rider) =>
        api.put(`/riders/update/${id}`, rider),

    delete: (id) =>
        api.delete(`/riders/delete/${id}`),

    addServiceType: (riderId, serviceTypeId) =>
        api.put(`/riders/${riderId}/service-types/${serviceTypeId}`),

    changeStand: (riderId, standNumber) =>
        api.patch(`/riders/${riderId}/stand`, null, {
            params: { standNumber }
        })
};

export default riderService;
