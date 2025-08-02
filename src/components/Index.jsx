import { useEffect } from "react";
import { useContactStore } from "../store/contact"; 

import ContactList from "./ContactList";
import Header from "./Header";

const Index = () => {

    const { fetchContacts, contacts } = useContactStore();

    useEffect(() => {
        fetchContacts();
    },[]);

    return (
        <>
            <Header />
            <main>
                <h2>Contact list</h2>

                {contacts && <ContactList />}

                {contacts.length == 0 &&
                    <div>
                        <p>Contact list is empty</p>
                    </div>
                }
            </main>
        </>
    );
};

export default Index;
