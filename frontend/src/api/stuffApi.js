import client from './client'

export const getStuffForArea = (areaId) =>
  client.get(`/areas/${areaId}/stuff`).then(r => r.data)

export const getStuff = (id) =>
  client.get(`/stuff/${id}`).then(r => r.data)

export const addStuff = (areaId, data) =>
  client.post(`/areas/${areaId}/stuff`, data).then(r => r.data)

export const updateStuff = (id, data) =>
  client.put(`/stuff/${id}`, data).then(r => r.data)

export const deleteStuff = (id) =>
  client.delete(`/stuff/${id}`)

export const searchStuff = (query) =>
  client.get(`/stuff/search?q=${encodeURIComponent(query)}`).then(r => r.data)
