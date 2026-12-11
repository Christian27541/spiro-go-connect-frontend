
import api from "./api";

const feedbackService = {
    getAll: () => api.get("/feedbacks/all"),

    getByCustomerPhone: (phone) =>
        api.get(`/feedbacks/customer/${phone}`),

    save: (rideRequestId, feedback) =>
        api.post("/feedbacks/save", feedback, {
            params: { rideRequestId }
        }),

    delete: (id) =>
        api.delete(`/feedbacks/delete/${id}`)
};

export default feedbackService;
