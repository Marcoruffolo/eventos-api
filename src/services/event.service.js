import { EventDAO } from "../dao/event.dao.js";
import { EventRepository } from "../repositories/event.repository.js";
import { AppError } from "../utils/AppError.js";

const eventRepository = new EventRepository(new EventDAO())

const checkImage = (image) => {
    if(image && !/^https:\/\/\S+$/.test(image)){
        throw new AppError("La imagen tiene que ser una URL que empiece con https://",400)
    }
}

export const createEvent = async(eventData, organizerId) => {
    checkImage(eventData.image)
    if(new Date(eventData.date) < new Date()){
        throw new AppError("no se puede crear un evento con fecha pasada",400)
    }

    if(eventData.capacity <= 0){
        throw new AppError("error de capacidad inválida",400)
    }
    if(eventData.price < 0){
        throw new AppError("error de precio inválido",400)
    }

    const event = await eventRepository.create({...eventData, organizer : organizerId})

    return event
}

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const ACCENTS = { a: "[aá]", e: "[eé]", i: "[ií]", o: "[oó]", u: "[uúü]", n: "[nñ]" }

const accentInsensitive = (text) => escapeRegex(
    text.normalize("NFD").replace(/[̀-ͯ]/g, "")
).replace(/[aeioun]/gi, (letter) => ACCENTS[letter.toLowerCase()])

export const getEvents = async(query) => {
    const page = Math.max(1, Math.floor(Number(query.page)) || 1)
    const limit = Math.min(50, Math.max(1, Math.floor(Number(query.limit)) || 10))

    let skip = (page - 1) * limit 
    const filter = {}
    if(query.category){
        filter.category = query.category
    }
    const publicStates = ["published", "cancelled", "finished"]
    filter.status = publicStates.includes(query.status) ? query.status : "published"
    if(query.location){
        filter.location = { $regex: escapeRegex(String(query.location)), $options: "i" }
    }
    if(String(query.search ?? "").trim()){
        const pattern = { $regex: accentInsensitive(String(query.search).trim()), $options: "i" }
        filter.$or = [{ title: pattern }, { location: pattern }, { category: pattern }]
    }

    if(query.dateFrom || query.dateTo){
        filter.date = {}

        if(query.dateFrom){
            filter.date.$gte = new Date(query.dateFrom)
        }
        if(query.dateTo){
            const dateTo = new Date(query.dateTo)
            if(query.dateTo.length === 10){
                dateTo.setUTCHours(23, 59, 59, 999)
            }
            filter.date.$lte = dateTo
        }
    }

    let sort = { date : 1 } 
    if(query.sortBy){
        sort = {}
        sort[query.sortBy] = query.order === "desc" ? -1 : 1
    }

    const events = await eventRepository.getAll(filter, skip, limit, sort)

    const total = await eventRepository.count(filter)

    const totalPages = Math.ceil(total / limit)

    return { events, page, limit, total, totalPages }
}

export const getMyEvents = async (organizerId) => {
    return eventRepository.findByOrganizer(organizerId)
}

export const getEventById = async (id) => {
    const event = await eventRepository.getById(id)

    if(!event){
        throw new AppError("Evento no encontrado",404)
    }
    return event
}

export const getVisibleEventById = async (id, user) => {
    const event = await getEventById(id)
    const isOwner = user && event.organizer.toString() === user.id
    const isAdmin = user?.role === "admin"

    if(event.status === "draft" && !isOwner && !isAdmin){
        throw new AppError("Evento no encontrado",404)
    }
    return event
}

const checkEvent = (event, user ) => {
    if(event.organizer.toString() !== user.id && user.role !== "admin"){
        throw new AppError("El usuario no tiene los permisos necesarios",403)
    }
    if(event.status === "cancelled"){
        throw new AppError("No se puede modificar un evento cancelado",400)
    }
}

export const updateEvent = async (id, data, user) => {
    const event = await getEventById(id)
    checkEvent(event, user)
    if(data.date && new Date(data.date) < new Date()){
        throw new AppError("no se puede modificar un evento con fecha pasada",400)
    }
    if(data.capacity <=  0 && data.capacity !== undefined){
        throw new AppError("Error de capacidad inválida",400)
    }
    if(data.price < 0 && data.price !== undefined){
        throw new AppError("Error de precio inválido",400)
    }
    checkImage(data.image)

    const updatedEvent = await eventRepository.updateById(id, data)
    return updatedEvent
}

export const seedEvents = async (organizerId, events) => {
    return Promise.all(events.map(({ title, ...data }) => eventRepository.upsertByTitle(organizerId, title, data)))
}

export const updateEventStatus = async (id, status, user) => {
    const event = await getEventById(id)
    checkEvent(event, user)
    const validStates = ["published", "cancelled", "draft", "finished"]
    if(!validStates.includes(status)){
        throw new AppError("estado no existente",400)
    }

    const updatedEvent = await eventRepository.updateById(id, { status })
    return updatedEvent
}

