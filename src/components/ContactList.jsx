import { useContactStore } from "../../store/contact";

import Contact from "./Contact";

const ContactList = () => {

    const { contacts } = useContactStore();

    return (
        <div className="container">

            {contacts.map(contact => (
                <Contact key={contact.id} contact={contact} />
            ))}

        </div>
    );
};

export default ContactList;
