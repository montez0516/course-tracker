import axios from "axios";

const api = axios.create({ baseURL: `http://${window.location.hostname}:3000/api`, headers: { "Content-Type": "application/json" } });

async function getCourses() {
    const response = await api.get("/courses");
    return response.data;

}

async function getCourse(id) {
    const response = await api.get(`/courses/${id}`);
    return response.data;
}


async function createCourse(data) {
    const response = await api.post('/courses', data);
    return response.data;
}

async function updateCourse(id, data) {
    const response = await api.put(`/courses/${id}`, data);
    return response.data;
}

async function deleteCourse(id) {
    await api.delete(`/courses/${id}`);
}

async function getAssignments() {
    const response = await api.get("/assignments");
    return response.data;

}

async function getAssignment(id) {
    const response = await api.get(`/assignments/${id}`);
    return response.data;
}

async function createAssignment(data) {
    const response = await api.post('/assignments', data);
    return response.data;
}

async function updateAssignment(id, data) {
    const response = await api.put(`/assignments/${id}`, data);
    return response.data;
}

async function deleteAssignment(id) {
    await api.delete(`/assignments/${id}`);
}

export {
    getCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse,
    getAssignments,
    getAssignment,
    createAssignment,
    updateAssignment,
    deleteAssignment
};