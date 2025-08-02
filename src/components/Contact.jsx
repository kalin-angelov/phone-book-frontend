const Contact = ( {contact} ) => {
  return (
    <article className="contact">
        <img src={contact.avatar !== "" ? contact.avatar : 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png'} alt="contact avatar"/>
        <h3>{contact.lastName === "" ? contact.firstName : contact.firstName + " " + contact.lastName}</h3>
        <p>{contact.region === "" ? "Unknown" : contact.region}</p>
        <p>{contact.phoneNumber}</p>
        <p>{contact.type}</p>
        <p>{contact.activity}</p>
        
        <div className="button-section">
            <button className="button edit" title="Edit contact">
                <i className="fa-solid fa-pen-to-square"></i>
            </button>
            
            <button className="button delete" title="Remove contact">
                <i className="fa-solid fa-trash"></i>
            </button>

            <button className="button block" title="Block contact">
                <i className="fa-solid fa-phone-slash"></i>
            </button>
        </div>
    </article>
  );
};

export default Contact
