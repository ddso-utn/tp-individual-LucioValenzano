import { createContext, useContext, useState } from "react";

const UserContext = createContext();

const USUARIOS_DEMO = {
    cliente: { id: "2", nombre: "Ana Gómez", rol: "cliente" },
    freelancer: { id: "1", nombre: "Juan Pérez", rol: "freelancer" },
};

export function UserProvider({ children }) {
    const [usuario, setUsuario] = useState(USUARIOS_DEMO.cliente);

    const cambiarRol = (rol) => setUsuario(USUARIOS_DEMO[rol]);

    return (
        <UserContext.Provider value={{ usuario, cambiarRol }}>
          {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}