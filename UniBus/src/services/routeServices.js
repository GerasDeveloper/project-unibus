import { routesMock } from "../mocks/routes.js";

export function getRoutes() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(routesMock);
        }, 1000); // Simular atraso de 1s
    } );
}