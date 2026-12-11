
import api from "./api";

const rideRequestService = {
    getAll: () => api.get("/ride-requests/all"),

    getById: (id) => api.get(`/ride-requests/${id}`),

    getByStatus: (status) =>
        api.get("/ride-requests/by-status", {
            params: { status }
        }),

    getBetweenDates: (start, end) =>
        api.get("/ride-requests/between", {
            params: { start, end }
        }),

    getStatsByStatus: () =>
        api.get("/ride-requests/stats/by-status"),

    getPage: (page = 0, size = 5, sort = "requestDate,desc") =>
        api.get("/ride-requests/page", {
            params: { page, size, sort }
        }),

    save: (rideRequest) =>
        api.post("/ride-requests/save", rideRequest),

    update: (id, rideRequest) =>
        api.put(`/ride-requests/update/${id}`, rideRequest),

    updateStatus: (id, status) =>
        api.patch(`/ride-requests/${id}/status`, null, {
            params: { status }
        }),

    delete: (id) =>
        api.delete(`/ride-requests/delete/${id}`),

    cancelDay: (riderId, date) =>
        api.patch("/ride-requests/cancel-day", null, {
            params: { riderId, date }
        })
};

export default rideRequestService;
