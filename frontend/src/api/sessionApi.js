import client from './client'

export const getSessions = (areaId) =>
  client.get(`/areas/${areaId}/sessions`).then(r => r.data)

export const getSession = (id) =>
  client.get(`/sessions/${id}`).then(r => r.data)

export const startSession = (areaId) =>
  client.post(`/areas/${areaId}/sessions`).then(r => r.data)

export const endSession = (id) =>
  client.put(`/sessions/${id}/end`).then(r => r.data)

export const deleteSession = (id) =>
  client.delete(`/sessions/${id}`)

export const addPoint = (sessionId, point) =>
  client.post(`/sessions/${sessionId}/points`, point).then(r => r.data)

export const addPoints = (sessionId, points) =>
  client.post(`/sessions/${sessionId}/points/batch`, points).then(r => r.data)

export const getAreaPoints = (areaId) =>
  client.get(`/areas/${areaId}/points`).then(r => r.data)
