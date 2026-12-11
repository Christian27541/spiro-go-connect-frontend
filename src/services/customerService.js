import api from "./api";

const customerService = {
    getAll: () => api.get("/customers/all"),

    getById: (id) => api.get(`/customers/${id}`),

    getByLastName: (lastName) =>
        api.get("/customers/by-last-name", {
            params: { lastName }
        }),

    getCustomersOfRider: (riderId) =>
        api.get(`/customers/of-rider/${riderId}`),

    save: (customer) =>
        api.post("/customers/save", customer),

    update: (id, customer) =>
        api.put(`/customers/update/${id}`, customer),

    delete: (id) =>
        api.delete(`/customers/delete/${id}`)
};

export default customerService;