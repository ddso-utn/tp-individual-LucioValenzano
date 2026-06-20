import { createContext, useContext, useState } from "react";

const UserContext = createContext();

const USUARIOS_DEMO = {
    ana: { id: "2", nombre: "Ana Gómez" },
    juan: { id: "1", nombre: "Juan Pérez" },
};

export function UserProvider({ children }) {
    const [usuario, setUsuario] = useState(USUARIOS_DEMO.ana);
    const cambiarUsuario = (key) => setUsuario(USUARIOS_DEMO[key]);

    return (
        <UserContext.Provider value={{ usuario, cambiarUsuario }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}