import fastify from "fastify";
import cors from "@fastify/cors"
import { get } from "http";

const server = fastify({ logger: true });

server.register(cors, {
    origin: "*",
});

const teams = [
    { id: 1, name: "McLaren", base: "United Kingdom" },
    { id: 2, name: "Mercedes", base: "United Kingdom" },
    { id: 3, name: "Red Bull", base: "United Kingdom" }

];

const drivers = [
    { id: 1, name: "Max", team: "Red Bull" },
    { id: 2, name: "Lewis Hamilton", team: "ferrari" },
    { id: 3, name: "Norrid", team: "McLaren" }

];

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200)

    return { teams }
});

interface DriverParams {
    id: string
};

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200)
    return { drivers }

});

server.get<{ Params: DriverParams }>("/driver/:id", async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find(d => d.id === id);

    if (!driver) {
        response.type("application/json").code(400);
        return { message: "Driver not found" }

    } else {
        response.type("application/json").code(200);
        return { driver }

    }
});

server.listen({ port: 3333 }), () => {
    console.log("Server init")
};