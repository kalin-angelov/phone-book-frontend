import { create } from "zustand";

const PATH = `http://localhost:8080/api/v1/contacts`;

export const useContactStore = create ((set) => ({
    contacts: [],
    setContacts: (contacts) => set( {contacts} ),
    createContact: async(newContact) => {

        const response = await fetch(`${PATH}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newContact)
        });

        const result = await response.json();
        set((state) => ({contacts:[...state.contacts, result.contact]}));
        return { success: true, message: "New contact added successfully"};
    },
    fetchContacts: async() => {
        const response = await fetch(`${PATH}`);
        const result = await response.json();
        console.log(response);
        
        set( {contacts: result} );
    }
}));